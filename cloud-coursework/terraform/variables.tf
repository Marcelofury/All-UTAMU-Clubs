variable "aws_region" {
  description = "AWS region used for the website bucket (the local default; CI uses the AWS_REGION repository secret)."
  type        = string
  default     = "eu-north-1"
}

variable "bucket_name" {
  description = "Globally unique name of the S3 bucket that hosts the static website."
  type        = string
  default     = "all-utamu-clubs-coursework-app-2026"
}

variable "environment" {
  description = "Environment tag applied to provisioned resources."
  type        = string
  default     = "production"
}
