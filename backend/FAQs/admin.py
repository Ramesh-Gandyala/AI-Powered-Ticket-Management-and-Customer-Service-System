
from django.contrib import admin
from .models import FAQ, FAQCategory


@admin.register(FAQCategory)
class FAQCategoryAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'name',
        'created_at',
    )

    search_fields = (
        'name',
    )

    ordering = ('name',)


@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'question',
        'category_ref',
        'is_published',
        'created_at',
    )

    list_filter = (
        'category_ref',
        'is_published',
    )

    search_fields = (
        'question',
        'answer',
    )

    ordering = ('-created_at',)
