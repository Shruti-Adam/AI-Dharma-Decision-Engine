from django.contrib import admin
from .models import User, QueryHistory, DecisionAnalysis

admin.site.register(User)
admin.site.register(QueryHistory)
admin.site.register(DecisionAnalysis)