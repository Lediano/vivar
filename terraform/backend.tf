terraform {
  backend "s3" {
    bucket       = "vivarmobileri-com-static-site"
    key          = "vivarmobileri/terraform.tfstate"
    region       = "eu-central-1"
    encrypt      = true
    use_lockfile = true
  }
}
