class EmployeesController < ApplicationController
  before_action :set_employee, only: %i[ show update destroy ]

  # GET /employees
  def index
    page = (params[:page] || 0).to_i
    page_size = (params[:pageSize] || 25).to_i    
    offset = page * page_size

    # Ensure stable pagination by adding an explicit order
    @employees = Employee.order(id: :asc).offset(offset).limit(page_size)
    total_count = Employee.count

    render json: {
      data: @employees,
      total: total_count,
      page: page,
      pageSize: page_size
    }
  end

  # GET /metadata
  def metadata
    job_titles = File.read(Rails.root.join('db', 'job_titles.txt')).split("\n").map(&:strip).reject(&:empty?)
    departments = File.read(Rails.root.join('db', 'departments.txt')).split("\n").map(&:strip).reject(&:empty?)
    countries = File.read(Rails.root.join('db', 'country.txt')).split("\n").map(&:strip).reject(&:empty?)

    render json: {
      job_titles: job_titles,
      departments: departments,
      countries: countries
    }
  end

  # GET /analytics
  def analytics
    query = Employee.all
    query = query.where(country: params[:country]) if params[:country].present?
    query = query.where(job_title: params[:job_title]) if params[:job_title].present?

    groups = query.group(:country, :currency).select(
      "country, currency, MIN(salary) as min_sal, MAX(salary) as max_sal, AVG(salary) as avg_sal, COUNT(*) as total_count"
    )

    results = groups.map do |g|
      {
        country: g.country,
        currency: g.currency,
        min: g.min_sal,
        max: g.max_sal,
        avg: g.avg_sal.to_f.round(2),
        count: g.total_count
      }
    end

    render json: results
  end

  # GET /employees/1
  def show
    render json: @employee
  end

  # POST /employees
  def create
    @employee = Employee.new(employee_params)

    if @employee.save
      render json: @employee, status: :created, location: @employee
    else
      render json: @employee.errors, status: :unprocessable_content
    end
  end

  # PATCH/PUT /employees/1
  def update
    if @employee.update(employee_params)
      render json: @employee
    else
      render json: @employee.errors, status: :unprocessable_content
    end
  end

  # DELETE /employees/1
  def destroy
    @employee.destroy!
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_employee
      @employee = Employee.find(params.expect(:id))
    end

    # Only allow a list of trusted parameters through.
    def employee_params
      permitted = [
        :full_name, :job_title, :department,
        :country, :currency, :grade, :salary
      ]
      permitted << :email if action_name == 'create'
      params.require(:employee).permit(permitted)
    end
end
