output "website_endpoint" {
  description = "Public HTTP endpoint of the S3 static website."
  value       = "http://${aws_s3_bucket_website_configuration.website.website_endpoint}"
}

output "bucket_id" {
  description = "Name of the S3 bucket used by the aws s3 sync deployment step."
  value       = aws_s3_bucket.website.id
}
