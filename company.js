 
app.post("/companies", async (req, res) => {
    try {
      const company = new Company(req.body);
      await company.save();
      res.status(201).json(company);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });
  
 
  app.get("/companies", async (req, res) => {
    try {
      const { name, industry, location } = req.query;
      let filter = {};
  
      if (name) filter.name = new RegExp(name, "i");
      if (industry) filter.industry = industry;
      if (location) filter.location = location;
  
      const companies = await Company.find(filter);
      res.json(companies);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  
 
  app.get("/companies/:id", async (req, res) => {
    const company = await Company.findById(req.params.id);
    res.json(company);
  });
  
 
  app.put("/companies/:id", async (req, res) => {
    const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(company);
  });
  
 
  app.delete("/companies/:id", async (req, res) => {
    await Company.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  });
  
  app.listen(5000, () => console.log("Server running on http://localhost:5000"));
  