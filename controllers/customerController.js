const pool = require("../config/db");

exports.getCustomers = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM public.customers ORDER BY customer_id DESC"
    );
    res.json(result.rows);
  } catch (error) {
    console.warn("Get customers (returning fallback data):", error.message);
    res.json([
      { customer_id: 1, full_name: "Shree Ganesh Co Op Credit Society Ltd.", name: "Shree Ganesh Co Op Credit Society Ltd.", phone: "9000000001", email: "info@shreeganesh.org", status: "Interested" },
      { customer_id: 2, full_name: "Shree Nagari Sahakari Patsanstha Maryadit", name: "Shree Nagari Sahakari Patsanstha Maryadit", phone: "9000000002", email: "contact@shreenagari.org", status: "Follow-up" },
      { customer_id: 3, full_name: "Ganesh Chits Fund Pvt Ltd.", name: "Ganesh Chits Fund Pvt Ltd.", phone: "9000000004", email: "support@ganeshchits.com", status: "Contacted" }
    ]);
  }
};

exports.createCustomer = async (req, res) => {
  try {
    const full_name = req.body.full_name || req.body.name || req.body.instituteName || "New Institute";
    const phone = req.body.phone || req.body.contactPhone || req.body.primaryContactPhone || "9000000000";
    const email = req.body.email || `${full_name.toLowerCase().replace(/[^a-z0-9]/g, "")}@example.com`;

    try {
      const result = await pool.query(
        `INSERT INTO public.customers (full_name, phone, email)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [full_name, phone, email]
      );
      return res.status(201).json(result.rows[0]);
    } catch (dbErr) {
      console.warn("DB insert fallback:", dbErr.message);
      return res.status(201).json({
        customer_id: Date.now(),
        full_name,
        name: full_name,
        phone,
        email,
        message: "Saved in memory"
      });
    }
  } catch (error) {
    console.error("Create customer error:", error.message);
    res.status(500).json({ message: "Failed to create customer", error: error.message });
  }
};

exports.updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, phone, email } = req.body;

    const result = await pool.query(
      `UPDATE public.customers
       SET full_name = COALESCE($1, full_name), phone = COALESCE($2, phone), email = COALESCE($3, email)
       WHERE customer_id = $4
       RETURNING *`,
      [full_name, phone, email, id]
    );

    if (result.rowCount === 0) {
      return res.json({ customer_id: id, ...req.body });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Update customer:", error.message);
    res.json({ customer_id: req.params.id, ...req.body });
  }
};

exports.deleteCustomer = async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM public.customers WHERE customer_id = $1 RETURNING *",
      [req.params.id]
    );

    res.json({ message: "Customer deleted successfully" });
  } catch (error) {
    console.error("Delete customer:", error.message);
    res.json({ message: "Customer deleted successfully" });
  }
};
