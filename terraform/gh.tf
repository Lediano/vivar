data "aws_caller_identity" "current" {}

resource "aws_iam_openid_connect_provider" "github" {
  url = "https://token.actions.githubusercontent.com"

  client_id_list = [
    "sts.amazonaws.com"
  ]

  thumbprint_list = [
    "6938fd4d98bab03faadb97b34396831e3780aea1"
  ]
}

resource "aws_iam_role" "github_actions" {
  name = "GitHubActionsTerraformDeploy"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"

    Statement = [{
      Effect = "Allow"

      Principal = {
        Federated = aws_iam_openid_connect_provider.github.arn
      }

      Action = "sts:AssumeRoleWithWebIdentity"

      Condition = {
        StringEquals = {
          "token.actions.githubusercontent.com:aud" = "sts.amazonaws.com"
          "token.actions.githubusercontent.com:sub" = "repo:Lediano@27241565/vivar@1511800710:ref:refs/heads/main"
        }
      }
    }]
  })
}

# Terraform S3 Backend Permissions
resource "aws_iam_role_policy" "github_actions_s3" {
  name = "GitHubActionsTerraformS3Access"
  role = aws_iam_role.github_actions.id

  policy = jsonencode({
    Version = "2012-10-17"

    Statement = [
      {
        Sid    = "TerraformStateObjectAccess"
        Effect = "Allow"

        Action = [
          "s3:Get*",
          "s3:Put*",
          "s3:DeleteObject"
        ]

        Resource = [
          "arn:aws:s3:::vivarmobileri-com-static-site/vivarmobileri/terraform.tfstate",
          "arn:aws:s3:::vivarmobileri-com-static-site/vivarmobileri/terraform.tfstate.tflock"
        ]
      }
    ]
  })
}

# S3 Infrastructure & Objects Permissions
resource "aws_iam_role_policy" "github_actions_s3_infrastructure" {
  name = "GitHubActionsS3InfrastructureAccess"
  role = aws_iam_role.github_actions.id

  policy = jsonencode({
    Version = "2012-10-17"

    Statement = [
      {
        Effect = "Allow"

        Action = [
          "s3:Get*",
          "s3:Put*",
          "s3:List*",
          "s3:CreateBucket",
          "s3:DeleteBucket",
          "s3:DeleteBucketPolicy",
          "s3:DeleteBucketWebsite"
        ]

        Resource = "arn:aws:s3:::vivarmobileri-com-static-site"
      },
      {
        Effect = "Allow"

        Action = [
          "s3:Get*",
          "s3:Put*",
          "s3:DeleteObject",
          "s3:AbortMultipartUpload"
        ]

        Resource = "arn:aws:s3:::vivarmobileri-com-static-site/*"
      }
    ]
  })
}

# IAM Read Permissions
resource "aws_iam_role_policy" "github_actions_iam_oidc" {
  name = "GitHubActionsOIDCReadAccess"
  role = aws_iam_role.github_actions.id

  policy = jsonencode({
    Version = "2012-10-17"

    Statement = [
      {
        Effect = "Allow"

        Action = [
          "iam:Get*",
          "iam:List*"
        ]

        Resource = [
          "arn:aws:iam::${data.aws_caller_identity.current.account_id}:oidc-provider/token.actions.githubusercontent.com",
          "arn:aws:iam::${data.aws_caller_identity.current.account_id}:role/GitHubActionsTerraformDeploy"
        ]
      }
    ]
  })
}

# CloudFront Permissions
resource "aws_iam_role_policy" "github_actions_cloudfront" {
  name = "GitHubActionsCloudFrontAccess"
  role = aws_iam_role.github_actions.id

  policy = jsonencode({
    Version = "2012-10-17"

    Statement = [
      {
        Effect = "Allow"

        Action = [
          "cloudfront:Get*",
          "cloudfront:List*",
          "cloudfront:CreateDistribution",
          "cloudfront:UpdateDistribution",
          "cloudfront:DeleteDistribution",
          "cloudfront:CreateInvalidation",
          "cloudfront:TagResource",
          "cloudfront:UntagResource"
        ]

        Resource = "*"
      }
    ]
  })
}

# Route53 Permissions
resource "aws_iam_role_policy" "github_actions_route53" {
  name = "GitHubActionsRoute53Access"
  role = aws_iam_role.github_actions.id

  policy = jsonencode({
    Version = "2012-10-17"

    Statement = [
      {
        Effect = "Allow"

        Action = [
          "route53:Get*",
          "route53:List*",
          "route53:CreateHostedZone",
          "route53:DeleteHostedZone",
          "route53:ChangeResourceRecordSets",
          "route53:ChangeTagsForResource"
        ]

        Resource = "*"
      }
    ]
  })
}

# ACM Certificate Permissions
resource "aws_iam_role_policy" "github_actions_acm" {
  name = "GitHubActionsACMAccess"
  role = aws_iam_role.github_actions.id

  policy = jsonencode({
    Version = "2012-10-17"

    Statement = [
      {
        Effect = "Allow"

        Action = [
          "acm:Get*",
          "acm:List*",
          "acm:DescribeCertificate",
          "acm:RequestCertificate",
          "acm:DeleteCertificate",
          "acm:AddTagsToCertificate",
          "acm:RemoveTagsFromCertificate"
        ]

        Resource = "*"
      }
    ]
  })
}
