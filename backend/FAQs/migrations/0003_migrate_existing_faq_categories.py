
from django.db import migrations


def migrate_faq_categories(apps, schema_editor):
    FAQ = apps.get_model("FAQs", "FAQ")
    FAQCategory = apps.get_model("FAQs", "FAQCategory")

    # Preserve every existing category and connect its FAQs
    for category_name in FAQ.objects.values_list(
        "category", flat=True
    ).distinct():

        category, created = FAQCategory.objects.get_or_create(
            name=category_name
        )

        FAQ.objects.filter(
            category=category_name
        ).update(category_ref=category)


def reverse_migrate_faq_categories(apps, schema_editor):
    FAQ = apps.get_model("FAQs", "FAQ")

    for faq in FAQ.objects.select_related("category_ref").all():
        if faq.category_ref:
            faq.category = faq.category_ref.name
            faq.save(update_fields=["category"])


class Migration(migrations.Migration):

    dependencies = [
        ("FAQs", "0002_faqcategory_alter_faq_category_faq_category_ref"),
    ]

    operations = [
        migrations.RunPython(
            migrate_faq_categories,
            reverse_migrate_faq_categories
        ),
    ]
