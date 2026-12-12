
from rest_framework import serializers

from .models import FAQ, FAQCategory


class FAQCategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = FAQCategory

        fields = [
            'id',
            'name',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at',
        ]


class FAQSerializer(serializers.ModelSerializer):

    category = serializers.PrimaryKeyRelatedField(
        source='category_ref',
        queryset=FAQCategory.objects.all()
    )

    category_name = serializers.CharField(
        source='category_ref.name',
        read_only=True
    )

    class Meta:
        model = FAQ

        fields = [
            'id',
            'question',
            'answer',
            'category',
            'category_name',
            'is_published',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'is_published',
            'created_at',
            'updated_at',
        ]
