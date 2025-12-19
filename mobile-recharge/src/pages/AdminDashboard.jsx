import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { rechargeAPI } from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chartData = [
  { name: "₹149", users: 120 },
  { name: "₹199", users: 200 },
  { name: "₹299", users: 80 },
  { name: "₹499", users: 60 },
];

const AdminDashboard = () => {
  const isAdmin = localStorage.getItem("adminAuth");
  if (!isAdmin) return <Navigate to="/admin-login" />;

  // ---------------- STATE ----------------
  const [plans, setPlans] = useState([]);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('plans');

  const [showModal, setShowModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [form, setForm] = useState({ name: "", price: "", validity: "", operator: "", description: "", data: "" });

  // ---------------- FETCH DATA ----------------
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const plansData = await rechargeAPI.getPlans();
      setPlans(plansData);
      
      // Fetch users and transactions with error handling
      try {
        const usersResponse = await fetch('http://localhost:5000/api/recharges/admin/users');
        const usersData = await usersResponse.json();
        setUsers(Array.isArray(usersData) ? usersData : []);
      } catch (error) {
        console.error('Failed to fetch users:', error);
        setUsers([]);
      }
      
      try {
        const transactionsResponse = await fetch('http://localhost:5000/api/recharges/admin/transactions');
        const transactionsData = await transactionsResponse.json();
        setTransactions(Array.isArray(transactionsData) ? transactionsData : []);
      } catch (error) {
        console.error('Failed to fetch transactions:', error);
        setTransactions([]);
      }
    } catch (error) {
      console.error('Failed to fetch plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPlans = async () => {
    try {
      const data = await rechargeAPI.getPlans();
      setPlans(data);
    } catch (error) {
      console.error('Failed to fetch plans:', error);
    }
  };

  // ---------------- HANDLERS ----------------
  const openAddModal = () => {
    setEditingPlan(null);
    setForm({ name: "", price: "", validity: "", operator: "", description: "", data: "" });
    setShowModal(true);
  };

  const openEditModal = (plan) => {
    setEditingPlan(plan);
    setForm(plan);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.price || !form.validity || !form.operator) {
      alert("Name, price, validity, and operator are required");
      return;
    }

    try {
      const planData = {
        name: form.name,
        price: Number(form.price),
        validity: Number(form.validity),
        operator: form.operator,
        description: form.description || '',
        data: form.data || ''
      };

      if (editingPlan) {
        // Update existing plan
        await fetch(`http://localhost:5000/api/recharges/plans/${editingPlan._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(planData)
        });
        alert('Plan updated successfully!');
      } else {
        // Create new plan
        await fetch('http://localhost:5000/api/recharges/plans', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(planData)
        });
        alert('Plan added successfully!');
      }

      await fetchPlans();
      setShowModal(false);
    } catch (error) {
      alert('Failed to save plan');
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this plan?")) {
      try {
        await fetch(`http://localhost:5000/api/recharges/plans/${id}`, {
          method: 'DELETE'
        });
        await fetchPlans();
        alert('Plan deleted successfully!');
      } catch (error) {
        alert('Failed to delete plan');
        console.error(error);
      }
    }
  };

  // ---------------- UI ----------------
  return (
    <div className="min-h-screen w-screen bg-gray-100 pt-24 px-6">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Stat title="Total Recharges" value="1,245" />
        <Stat title="Active Plans" value={plans.length} />
        <Stat title="Revenue" value="₹92,000" />
      </div>

      {/* GRAPH */}
      <div className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold mb-4">
          Recharge Statistics
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="users" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* TABS */}
      <div className="flex space-x-1 mb-8 bg-white rounded-lg p-1 shadow w-fit">
        <button
          onClick={() => setActiveTab('plans')}
          className={`px-6 py-2 rounded-md font-medium ${activeTab === 'plans' ? 'bg-blue-500 text-white' : 'text-gray-600'}`}
        >
          Plans
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-6 py-2 rounded-md font-medium ${activeTab === 'users' ? 'bg-blue-500 text-white' : 'text-gray-600'}`}
        >
          Users ({users.length})
        </button>
        <button
          onClick={() => setActiveTab('transactions')}
          className={`px-6 py-2 rounded-md font-medium ${activeTab === 'transactions' ? 'bg-blue-500 text-white' : 'text-gray-600'}`}
        >
          Transactions ({transactions.length})
        </button>
      </div>

      {/* PLANS TAB */}
      {activeTab === 'plans' && (
        <div className="bg-white p-6 rounded-xl shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">Manage Recharge Plans</h2>
            <button
              onClick={openAddModal}
              className="bg-green-500 text-white px-4 py-2 rounded"
            >
              + Add New Plan
            </button>
          </div>

        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">Plan</th>
              <th>Price</th>
              <th>Validity</th>
              <th>Operator</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {plans.map((plan) => (
              <tr key={plan._id} className="text-center border-t">
                <td>{plan.name}</td>
                <td>₹{plan.price}</td>
                <td>{plan.validity} days</td>
                <td>{plan.operator}</td>
                <td className="space-x-3">
                  <button
                    onClick={() => openEditModal(plan)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(plan._id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}

      {/* USERS TAB */}
      {activeTab === 'users' && (
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-semibold mb-4">User History</h2>
          <div className="overflow-x-auto">
            <table className="w-full border">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-2 text-left">Name</th>
                  <th className="p-2 text-left">Email</th>
                  <th className="p-2 text-left">Phone</th>
                  <th className="p-2 text-left">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-t">
                    <td className="p-2">{user.name}</td>
                    <td className="p-2">{user.email}</td>
                    <td className="p-2">{user.phone}</td>
                    <td className="p-2">{new Date(user.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TRANSACTIONS TAB */}
      {activeTab === 'transactions' && (
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Transaction History</h2>
          <div className="overflow-x-auto">
            <table className="w-full border">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-2 text-left">User</th>
                  <th className="p-2 text-left">Plan</th>
                  <th className="p-2 text-left">Price</th>
                  <th className="p-2 text-left">Mobile</th>
                  <th className="p-2 text-left">Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction._id} className="border-t">
                    <td className="p-2">{transaction.userId?.name || 'Unknown'}</td>
                    <td className="p-2">{transaction.planName}</td>
                    <td className="p-2">₹{transaction.price}</td>
                    <td className="p-2">{transaction.mobileNumber}</td>
                    <td className="p-2">{new Date(transaction.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL */}
      {showModal && (
        <Modal
          form={form}
          setForm={setForm}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
          editing={!!editingPlan}
        />
      )}
    </div>
  );
};

// ---------------- COMPONENTS ----------------

const Stat = ({ title, value }) => (
  <div className="bg-white p-6 rounded-xl shadow">
    <p className="text-gray-500">{title}</p>
    <h2 className="text-3xl font-bold">{value}</h2>
  </div>
);

const Modal = ({ form, setForm, onClose, onSave, editing }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-xl w-full max-w-md">
      <h2 className="text-2xl font-bold mb-4">
        {editing ? "Edit Plan" : "Add Plan"}
      </h2>

      <input
        className="w-full border p-2 mb-3"
        placeholder="Plan Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        className="w-full border p-2 mb-3"
        placeholder="Price"
        type="number"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      <input
        className="w-full border p-2 mb-3"
        placeholder="Validity (days)"
        type="number"
        value={form.validity}
        onChange={(e) => setForm({ ...form, validity: e.target.value })}
      />

      <input
        className="w-full border p-2 mb-3"
        placeholder="Operator (e.g. Airtel, Jio, Vi)"
        value={form.operator}
        onChange={(e) => setForm({ ...form, operator: e.target.value })}
      />

      <input
        className="w-full border p-2 mb-3"
        placeholder="Data (e.g. 2GB/day, Unlimited)"
        value={form.data}
        onChange={(e) => setForm({ ...form, data: e.target.value })}
      />

      <textarea
        className="w-full border p-2 mb-4"
        placeholder="Description (optional)"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <div className="flex justify-end gap-3">
        <button onClick={onClose} className="px-4 py-2 border rounded">
          Cancel
        </button>
        <button
          onClick={onSave}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Save
        </button>
      </div>
    </div>
  </div>
);

export default AdminDashboard;
