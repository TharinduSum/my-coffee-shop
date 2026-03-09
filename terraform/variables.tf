variable "aws_region" {
  description = "AWS region to deploy resources into"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Used as a prefix/name for all AWS resources"
  type        = string
  default     = "react-project"
}

variable "my_ip" {
  description = "Your public IP in CIDR notation (e.g. 203.0.113.10/32). Used to restrict SSH access."
  type        = string
  # Replace with your actual IP: curl -s https://checkip.amazonaws.com
  default     = "0.0.0.0/0"
}

variable "key_name" {
  description = "Name of the EC2 Key Pair to enable SSH access. Must already exist in the AWS console."
  type        = string
  # Replace with your actual key pair name
  default     = "my-key-pair"
}

variable "ami_id" {
  description = "AMI ID for the EC2 instance. Default is Amazon Linux 2023 in us-east-1."
  type        = string
  # Amazon Linux 2023 (us-east-1) — update if using a different region:
  # https://aws.amazon.com/blogs/compute/query-for-the-latest-amazon-linux-ami-ids-using-aws-systems-manager-parameter-store/
  default     = "ami-0c101f26f147fa7fd"
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t3.micro"
}
