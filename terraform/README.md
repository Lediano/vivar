# Vivar Website Infrastructure (Terraform)

Provisions a static website architecture on AWS matching `personal_website`:
- **S3**: Private bucket storing site files with default AES256 encryption and public access blocked.
- **Origin Access Control (OAC)**: Securely signs CloudFront requests to S3.
- **CloudFront**: Global CDN with HTTP-to-HTTPS redirection, TLSv1.2_2021, and IPv6.
- **ACM**: Automated DNS-validated SSL certificate in `us-east-1`.
- **Route 53**: Alias records (A and AAAA) pointing the root domain and `www` subdomain to CloudFront.
- **S3 Objects**: Automatically uploads site files with MIME types and MD5 change detection.

## Prerequisites

1. AWS CLI configured with credentials:
   ```bash
   aws configure
   ```
2. Your domain must have a public Hosted Zone visible in Route 53.

## Deployment

1. Copy the example variables file and set your domain:
   ```bash
   cd terraform
   cp terraform.tfvars.example terraform.tfvars
   ```
2. Review and apply:
   ```bash
   terraform init
   terraform plan
   terraform apply
   ```

> **Note**: CloudFront distribution creation and ACM DNS validation typically take 3–5 minutes on AWS.

## Updating the site

After changing HTML, CSS, JS, or images, run `terraform apply` to upload updated files, then invalidate CloudFront:

```bash
aws cloudfront create-invalidation \
  --distribution-id "$(terraform output -raw cloudfront_distribution_id)" \
  --paths "/*"
```
