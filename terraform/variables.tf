variable "aws_region" {
  description = "AWS region to deploy resources into"
  type        = string
}

variable "project_name" {
  description = "Used as a prefix/name for all AWS resources"
  type        = string
}

variable "my_ip" {
  description = "Your public IP in CIDR notation (e.g. 203.0.113.10/32). Restricts SSH access."
  type        = string
}

variable "key_name" {
  description = "Name of an existing EC2 Key Pair to enable SSH access"
  type        = string
}

variable "ami_id" {
  description = "AMI ID for the EC2 instance (must match the target region)"
  type        = string
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t3.micro"
}
