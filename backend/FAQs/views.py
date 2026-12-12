
from django.db.models import Q
from django.db.models.deletion import ProtectedError
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import FAQ, FAQCategory
from .serializers import FAQSerializer, FAQCategorySerializer
from .permissions import IsAdminOrReadOnly


class FAQListCreateAPIView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsAdminOrReadOnly,
    ]

    def get(self, request):

        if request.user.role == "ADMIN":
            faqs = FAQ.objects.all()
        else:
            faqs = FAQ.objects.filter(is_published=True)

        search_query = request.query_params.get("search")

        if search_query:
            faqs = faqs.filter(
                Q(question__icontains=search_query) |
                Q(answer__icontains=search_query)
            )

        category = request.query_params.get("category")

        if category:
            faqs = faqs.filter(
                category_ref__name__iexact=category
            )

        faqs = faqs.select_related(
            "category_ref"
        ).order_by("-created_at")

        serializer = FAQSerializer(faqs, many=True)

        return Response({
            "success": True,
            "count": faqs.count(),
            "data": serializer.data,
        }, status=status.HTTP_200_OK)

    def post(self, request):

        serializer = FAQSerializer(data=request.data)

        if serializer.is_valid():

            # Every newly created FAQ starts unpublished.
            faq = serializer.save(is_published=False)

            return Response({
                "success": True,
                "message": "FAQ created successfully. It is currently unpublished.",
                "data": FAQSerializer(faq).data,
            }, status=status.HTTP_201_CREATED)

        return Response({
            "success": False,
            "errors": serializer.errors,
        }, status=status.HTTP_400_BAD_REQUEST)


class FAQDetailAPIView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsAdminOrReadOnly,
    ]

    def get_object(self, request, faq_id):

        if request.user.role == "ADMIN":
            queryset = FAQ.objects.all()
        else:
            queryset = FAQ.objects.filter(is_published=True)

        return get_object_or_404(
            queryset.select_related("category_ref"),
            id=faq_id
        )

    def get(self, request, faq_id):

        faq = self.get_object(request, faq_id)

        serializer = FAQSerializer(faq)

        return Response({
            "success": True,
            "data": serializer.data,
        }, status=status.HTTP_200_OK)

    def patch(self, request, faq_id):

        faq = self.get_object(request, faq_id)

        serializer = FAQSerializer(
            faq,
            data=request.data,
            partial=True,
        )

        if serializer.is_valid():

            serializer.save()

            return Response({
                "success": True,
                "message": "FAQ updated successfully.",
                "data": serializer.data,
            }, status=status.HTTP_200_OK)

        return Response({
            "success": False,
            "errors": serializer.errors,
        }, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, faq_id):

        faq = self.get_object(request, faq_id)

        faq.delete()

        return Response({
            "success": True,
            "message": "FAQ deleted successfully.",
        }, status=status.HTTP_200_OK)


class FAQPublishAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, faq_id):

        if request.user.role != "ADMIN":
            return Response({
                "success": False,
                "message": "Only Admin users can publish FAQs.",
            }, status=status.HTTP_403_FORBIDDEN)

        faq = get_object_or_404(FAQ, id=faq_id)

        faq.is_published = True
        faq.save(update_fields=["is_published", "updated_at"])

        return Response({
            "success": True,
            "message": "FAQ published successfully.",
            "data": FAQSerializer(faq).data,
        }, status=status.HTTP_200_OK)


class FAQUnpublishAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, faq_id):

        if request.user.role != "ADMIN":
            return Response({
                "success": False,
                "message": "Only Admin users can unpublish FAQs.",
            }, status=status.HTTP_403_FORBIDDEN)

        faq = get_object_or_404(FAQ, id=faq_id)

        faq.is_published = False
        faq.save(update_fields=["is_published", "updated_at"])

        return Response({
            "success": True,
            "message": "FAQ unpublished successfully.",
            "data": FAQSerializer(faq).data,
        }, status=status.HTTP_200_OK)


class FAQCategoryListCreateAPIView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsAdminOrReadOnly,
    ]

    def get(self, request):

        if request.user.role == "ADMIN":
            categories = FAQCategory.objects.all()
        else:
            categories = FAQCategory.objects.filter(
                faqs__is_published=True
            ).distinct()

        categories = categories.order_by("name")

        serializer = FAQCategorySerializer(
            categories,
            many=True
        )

        return Response({
            "success": True,
            "count": categories.count(),
            "data": serializer.data,
        }, status=status.HTTP_200_OK)

    def post(self, request):

        serializer = FAQCategorySerializer(data=request.data)

        if serializer.is_valid():

            category = serializer.save()

            return Response({
                "success": True,
                "message": "FAQ category created successfully.",
                "data": FAQCategorySerializer(category).data,
            }, status=status.HTTP_201_CREATED)

        return Response({
            "success": False,
            "errors": serializer.errors,
        }, status=status.HTTP_400_BAD_REQUEST)


class FAQCategoryDetailAPIView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsAdminOrReadOnly,
    ]

    def patch(self, request, category_id):

        category = get_object_or_404(
            FAQCategory,
            id=category_id
        )

        serializer = FAQCategorySerializer(
            category,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            serializer.save()

            return Response({
                "success": True,
                "message": "FAQ category updated successfully.",
                "data": serializer.data,
            }, status=status.HTTP_200_OK)

        return Response({
            "success": False,
            "errors": serializer.errors,
        }, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, category_id):

        category = get_object_or_404(
            FAQCategory,
            id=category_id
        )

        try:
            category.delete()

        except ProtectedError:
            return Response({
                "success": False,
                "message": "This category cannot be deleted because FAQs are assigned to it.",
            }, status=status.HTTP_400_BAD_REQUEST)

        return Response({
            "success": True,
            "message": "FAQ category deleted successfully.",
        }, status=status.HTTP_200_OK)
