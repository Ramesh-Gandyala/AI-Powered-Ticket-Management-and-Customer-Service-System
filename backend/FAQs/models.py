
from django.db import models


class FAQCategory(models.Model):

    name = models.CharField(
        max_length=100,
        unique=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class FAQ(models.Model):

    question = models.CharField(
        max_length=255,
        unique=True
    )

    answer = models.TextField()

    category_ref = models.ForeignKey(
        FAQCategory,
        on_delete=models.PROTECT,
        related_name="faqs"
    )

    is_published = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.question
