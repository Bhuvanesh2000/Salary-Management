require "test_helper"

class EmployeesControllerTest < ActionDispatch::IntegrationTest
  setup do
    @employee = employees(:one)
  end

  test "should get index with pagination" do
    get employees_url(page: 0, pageSize: 5), as: :json
    assert_response :success
    json_response = JSON.parse(@response.body)
    assert_includes json_response.keys, "data"
    assert_includes json_response.keys, "total"
  end

  test "should create employee" do
    assert_difference("Employee.count") do
      post employees_url, params: { 
        employee: { 
          full_name: "New Guy",
          email: "new@example.com",
          job_title: "Software Engineer",
          department: "Engineering",
          country: "USA",
          currency: "USD",
          grade: "L1",
          salary: 50000
        } 
      }, as: :json
    end
    assert_response :created
  end

  test "should not update email on patch" do
    old_email = @employee.email
    patch employee_url(@employee), params: { 
      employee: { 
        email: "hacker@example.com",
        job_title: "CEO"
      } 
    }, as: :json
    
    assert_response :success
    @employee.reload
    assert_equal old_email, @employee.email
    assert_equal "CEO", @employee.job_title
  end

  test "should get metadata" do
    get metadata_url, as: :json
    assert_response :success
    json_response = JSON.parse(@response.body)
    assert_includes json_response.keys, "countries"
    assert_includes json_response.keys, "job_titles"
  end

  test "should get analytics" do
    get analytics_url, params: { country: "USA" }, as: :json
    assert_response :success
    json_response = JSON.parse(@response.body)
    assert_kind_of Array, json_response
  end

  test "should soft destroy employee" do
    assert_difference("Employee.count", -1) do
      delete employee_url(@employee), as: :json
    end
    assert_response :no_content
    assert_not_nil Employee.with_deleted.find(@employee.id).deleted_at
  end
end
