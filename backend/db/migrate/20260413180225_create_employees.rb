class CreateEmployees < ActiveRecord::Migration[8.1]
  def change
    create_table :employees do |t|
      t.string :hash_id, null: false
      t.string :full_name, null: false
      t.string :email, null: false
      t.string :job_title, null: false
      t.string :department, null: false
      t.string :grade, null: false
      t.string :country, null: false
      t.string :currency, null: false
      t.integer :salary, null: false
      t.datetime :deleted_at

      t.timestamps
    end

    add_index :employees, :hash_id, unique: true
    add_index :employees, :email, unique: true
    add_index :employees, :country
    add_index :employees, :job_title
  end
end
