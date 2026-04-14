class Employee < ApplicationRecord
  acts_as_paranoid
  has_paper_trail

  validates :hash_id, presence: true, uniqueness: true
  validates :full_name, presence: true
  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :job_title, presence: true
  validates :department, presence: true
  validates :grade, presence: true
  validates :country, presence: true
  validates :currency, presence: true
  validates :salary, presence: true, numericality: { greater_than_or_equal_to: 0 }

  before_validation :set_hash_id, on: :create

  private

  def set_hash_id
    self.hash_id ||= SecureRandom.urlsafe_base64(10)
  end
end
