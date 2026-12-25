locals {
  site_root = "${path.module}/.."

  mime_types = {
    "html"  = "text/html; charset=utf-8"
    "css"   = "text/css; charset=utf-8"
    "js"    = "application/javascript; charset=utf-8"
    "json"  = "application/json"
    "png"   = "image/png"
    "jpg"   = "image/jpeg"
    "jpeg"  = "image/jpeg"
    "webp"  = "image/webp"
    "svg"   = "image/svg+xml"
    "ico"   = "image/x-icon"
    "woff2" = "font/woff2"
    "txt"   = "text/plain"
    "xml"   = "application/xml"
  }

  # Upload website files while excluding dotfiles, terraform directory, and markdown docs
  all_files = [
    for f in fileset(local.site_root, "**") : f
    if !startswith(f, ".") && !startswith(f, "terraform/") && !endswith(f, ".md")
  ]
}

# Upload files to S3 with proper Content-Type and MD5 change detection
resource "aws_s3_object" "site_files" {
  for_each = toset(local.all_files)

  bucket = aws_s3_bucket.site.id
  key    = each.value
  source = "${local.site_root}/${each.value}"
  etag   = filemd5("${local.site_root}/${each.value}")

  content_type = lookup(
    local.mime_types,
    lower(element(reverse(split(".", each.value)), 0)),
    "binary/octet-stream"
  )
}
