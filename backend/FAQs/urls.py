
from django.urls import path

from .views import (
    FAQListCreateAPIView,
    FAQDetailAPIView,
    FAQPublishAPIView,
    FAQUnpublishAPIView,
    FAQCategoryListCreateAPIView,
    FAQCategoryDetailAPIView,
)


urlpatterns = [

    # FAQ list and creation
    path(
        "",
        FAQListCreateAPIView.as_view(),
        name="faq-list-create"
    ),

    # Category management
    path(
        "categories/",
        FAQCategoryListCreateAPIView.as_view(),
        name="faq-category-list-create"
    ),

    path(
        "categories/<int:category_id>/",
        FAQCategoryDetailAPIView.as_view(),
        name="faq-category-detail"
    ),

    # FAQ publishing controls
    path(
        "<int:faq_id>/publish/",
        FAQPublishAPIView.as_view(),
        name="faq-publish"
    ),

    path(
        "<int:faq_id>/unpublish/",
        FAQUnpublishAPIView.as_view(),
        name="faq-unpublish"
    ),

    # FAQ details, updates and deletion
    path(
        "<int:faq_id>/",
        FAQDetailAPIView.as_view(),
        name="faq-detail"
    ),

]
