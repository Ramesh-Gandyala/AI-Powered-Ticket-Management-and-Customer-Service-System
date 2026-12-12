
import logging

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny

from .services import get_ultron_ollama_response


logger = logging.getLogger(__name__)


class ULTRONChatAPIView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        customer_message = request.data.get("message")

        # Validate empty or invalid messages
        if not isinstance(customer_message, str) or not customer_message.strip():
            return Response(
                {
                    "success": False,
                    "message": "Please provide a valid message."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        customer_message = customer_message.strip()

        # Limit message length
        if len(customer_message) > 2000:
            return Response(
                {
                    "success": False,
                    "message": "Message cannot exceed 2000 characters."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            ultron_response = get_ultron_ollama_response(customer_message)

            return Response(
                {
                    "success": True,
                    "assistant": "ULTRON",
                    "customer_message": customer_message,
                    "response": ultron_response
                },
                status=status.HTTP_200_OK
            )

        except Exception:
            logger.exception(
                "ULTRON failed to process the customer request."
            )

            return Response(
                {
                    "success": False,
                    "message": "ULTRON is temporarily unavailable. Please try again later."
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
