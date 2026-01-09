
const prompt = require('prompt-sync')();

require('dotenv').config();


const mongoose = require('mongoose');
const Customer = require('./model/customer.js');

// ----- MongoDB Connection -----
mongoose.connect(process.env.MONGO_URI, )
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error(err));

// ----- Helper Functions -----
async function createCustomer() {
  const name = prompt('Enter customer name: ');
  const age = Number(prompt('Enter customer age: '));

  const customer = new Customer({ name, age });
  await customer.save();

  console.log('Customer created successfully.');
}

async function viewCustomers() {
  const customers = await Customer.find();

  if (customers.length === 0) {
    console.log('No customers found.');
    return;
  }

  console.log('\nCustomers:');
  customers.forEach(c => {
    console.log(`ID: ${c._id} | Name: ${c.name} | Age: ${c.age}`);
  });
}

async function updateCustomer() {
  await viewCustomers();
  const id = prompt('\nEnter the ID of the customer to update: ');

  const customer = await Customer.findById(id);
  if (!customer) {
    console.log('Customer not found.');
    return;
  }

  const name = prompt(`Enter new name (${customer.name}): `) || customer.name;
  const ageInput = prompt(`Enter new age (${customer.age}): `);
  const age = ageInput ? Number(ageInput) : customer.age;

  customer.name = name;
  customer.age = age;
  await customer.save();

  console.log('Customer updated successfully.');
}

async function deleteCustomer() {
  await viewCustomers();
  const id = prompt('\nEnter the ID of the customer to delete: ');

  const result = await Customer.findByIdAndDelete(id);
  if (!result) {
    console.log('Customer not found.');
    return;
  }

  console.log('Customer deleted successfully.');
}

// ----- Menu System -----
async function mainMenu() {
  console.log('\n=== Customer Management System ===');
  console.log('1. Create Customer');
  console.log('2. View Customers');
  console.log('3. Update Customer');
  console.log('4. Delete Customer');
  console.log('5. Quit');

  const choice = prompt('Number of action to run: ');

  switch (choice) {
    case '1':
      await createCustomer();
      break;
    case '2':
      await viewCustomers();
      break;
    case '3':
      await updateCustomer();
      break;
    case '4':
      await deleteCustomer();
      break;
    case '5':
      console.log('exiting...');
      mongoose.connection.close();
      process.exit(0);
    default:
      console.log('Invalid choice. Please try again.');
  }
}

// ----- App Entry Point -----
async function startApp() {
  console.log('Welcome to the the CRM');
  console.log('\nWhat would you like to do?');

  while (true) {
    await mainMenu();
  }
}

startApp();
