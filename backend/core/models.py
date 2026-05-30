from django.db import models

class User(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()

    def __str__(self):
        return self.name


class QueryHistory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    question = models.TextField()
    emotion = models.CharField(max_length=50, default="neutral")
    response = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.question


class DecisionAnalysis(models.Model):
    query = models.ForeignKey(QueryHistory, on_delete=models.CASCADE)
    dharma_score = models.IntegerField(default=0)
    suggested_action = models.TextField()

    def __str__(self):
        return f"Decision for {self.query.id}"