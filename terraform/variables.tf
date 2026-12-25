variable "aws_region" {
  description = "AWS region for primary resources (e.g. S3 bucket)"
  type        = string
  default     = "eu-central-1"
}

variable "domain_name" {
  description = "The root domain name hosted in Route 53 (e.g. vivartirana.al)"
  type        = string
  default     = "vivarmobileri.com"
}

variable "include_www" {
  description = "Whether to include www subdomain alias and DNS records"
  type        = bool
  default     = true
}
