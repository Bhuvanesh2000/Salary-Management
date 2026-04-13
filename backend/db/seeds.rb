# backend/db/seeds.rb
require 'securerandom'
require 'set'

puts "Cleaning up db (Fast delete)..."
Employee.delete_all

# Helper to read and sanitize lines from files
def load_and_sanitize(filename)
  file_path = Rails.root.join('db', filename)
  return [] unless File.exist?(file_path)
  
  File.readlines(file_path).map do |line|
    line.strip.encode('UTF-8', invalid: :replace, undef: :replace, replace: '')
  end.reject(&:empty?)
end

puts "Loading text data..."
first_names = load_and_sanitize('first_names.txt')
last_names  = load_and_sanitize('last_names.txt')
departments = load_and_sanitize('departments.txt')
job_titles  = load_and_sanitize('job_titles.txt')
countries   = load_and_sanitize('country.txt')
grades = ["G1", "G2", "G3", "G4", "G5", "G6"]

# Approximate lookup map for currencies based on known test countries.
# Unmapped countries default to USD.
currencies_by_country = {
  "USA" => "USD",
  "UK" => "GBP",
  "India" => "INR",
  "Germany" => "EUR",
  "France" => "EUR",
  "Canada" => "CAD",
  "Australia" => "AUD",
  "Singapore" => "SGD"
}

target_records = 100
batch_size = 1_000
employees_batch = []
used_emails = Set.new

puts "Generating #{target_records} employees..."

# Pinpoint a single timestamp for batch insertions 
# (useful if you want to bypass AR callbacks for speed but still record creation time)
time_now = Time.current

target_records.times do |i|
  first_name = first_names.sample
  last_name = last_names.sample
  full_name = "#{first_name} #{last_name}"
  
  # Ensure unique email by stripping out invalid characters
  base_email = "#{first_name.downcase.gsub(/[^a-z0-9]/, '')}.#{last_name.downcase.gsub(/[^a-z0-9]/, '')}"
  email = "#{base_email}@example.com"
  
  counter = 1
  while used_emails.include?(email)
    email = "#{base_email}#{counter}@example.com"
    counter += 1
  end
  used_emails.add(email)

  country = countries.sample
  currency = currencies_by_country[country] || "USD"
  
  # Salary logic: base + random variation scaling by Grade
  grade = grades.sample
  grade_multiplier = (grades.index(grade) + 1) * 8_000
  base_salary = rand(40_000..90_000)
  salary = base_salary + grade_multiplier

  employees_batch << {
    hash_id: SecureRandom.urlsafe_base64(10),
    full_name: full_name,
    email: email,
    job_title: job_titles.sample,
    department: departments.sample,
    grade: grade,
    country: country,
    currency: currency,
    salary: salary,
    created_at: time_now,
    updated_at: time_now
  }

  if employees_batch.size >= batch_size || i == target_records - 1
    Employee.insert_all(employees_batch)
    print "."
    employees_batch.clear
  end
end

puts "\nSeeding complete! Total employees: #{Employee.count}"
