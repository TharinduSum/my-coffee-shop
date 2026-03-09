output "ecr_repository_url" {
  description = "The URL of the ECR repository (used in GitHub Actions to push/pull images)"
  value       = aws_ecr_repository.app.repository_url
}

output "ecr_repository_name" {
  description = "The name of the ECR repository"
  value       = aws_ecr_repository.app.name
}

output "ec2_public_ip" {
  description = "Public IP address of the EC2 instance (use this to access your app)"
  value       = aws_instance.app.public_ip
}

output "ec2_public_dns" {
  description = "Public DNS hostname of the EC2 instance"
  value       = aws_instance.app.public_dns
}

output "aws_account_id" {
  description = "AWS Account ID (useful for constructing ECR URLs)"
  value       = data.aws_caller_identity.current.account_id
}

output "app_url" {
  description = "URL to access the deployed React application"
  value       = "http://${aws_instance.app.public_ip}"
}
