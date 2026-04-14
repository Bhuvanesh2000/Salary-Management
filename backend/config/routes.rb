Rails.application.routes.draw do
  resources :employees
  get "metadata" => "employees#metadata"
  get "up" => "rails/health#show", as: :rails_health_check
end
