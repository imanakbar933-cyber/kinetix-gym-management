import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Plus, Eye, Pencil, Trash2,
  ChevronLeft, ChevronRight, Users,
  ArrowLeft, Save, User, CalendarDays,
  CreditCard, Image as ImageIcon, Filter, RotateCcw
} from "lucide-react";
import "./MembersList.css";

const initialMembers = [
  { id: 1, name: "Ali Hassan", package: "Gold Membership", joinDate: "8/21/15", expireDate: "12/4/17", paid: 450, due: 450, status: "Unpaid", image: "https://i.pravatar.cc/150?img=11" },
  { id: 2, name: "Ahmed Raza", package: "Silver Membership", joinDate: "5/19/12", expireDate: "2/11/12", paid: 300, due: 150, status: "Partial", image: "https://i.pravatar.cc/150?img=12" },
  { id: 3, name: "Fatima Noor", package: "Platinum Membership", joinDate: "3/4/16", expireDate: "10/6/13", paid: 600, due: 0, status: "Paid", image: "https://i.pravatar.cc/150?img=45" },
  { id: 4, name: "Usman Tariq", package: "Gold Membership", joinDate: "5/27/15", expireDate: "7/11/19", paid: 0, due: 450, status: "Unpaid", image: "https://i.pravatar.cc/150?img=13" },
  { id: 5, name: "Ayesha Khan", package: "Silver Membership", joinDate: "9/18/16", expireDate: "8/2/19", paid: 450, due: 0, status: "Paid", image: "https://i.pravatar.cc/150?img=47" },
  { id: 6, name: "Bilal Ahmed", package: "Platinum Membership", joinDate: "8/15/17", expireDate: "7/27/13", paid: 450, due: 0, status: "Paid", image: "https://i.pravatar.cc/150?img=14" },
  { id: 7, name: "Zainab Malik", package: "Gold Membership", joinDate: "12/4/17", expireDate: "7/18/17", paid: 200, due: 250, status: "Partial", image: "https://i.pravatar.cc/150?img=48" },
  { id: 8, name: "Hassan Sheikh", package: "Silver Membership", joinDate: "5/27/15", expireDate: "12/10/13", paid: 450, due: 0, status: "Paid", image: "https://i.pravatar.cc/150?img=15" },
  { id: 9, name: "Maryam Iqbal", package: "Platinum Membership", joinDate: "10/6/13", expireDate: "4/4/18", paid: 0, due: 450, status: "Unpaid", image: "https://i.pravatar.cc/150?img=44" },
  { id: 10, name: "Hamza Siddiqui", package: "Gold Membership", joinDate: "7/27/13", expireDate: "3/4/16", paid: 450, due: 0, status: "Paid", image: "https://i.pravatar.cc/150?img=16" }
];

const emptyForm = {
  name: "",
  package: "Gold Membership",
  joinDate: "",
  expireDate: "",
  paid: "",
  due: "",
  status: "Unpaid",
  image: ""
};

const PageHeader = ({ title, subtitle }) => (
  <div className="members-header">
    <h1>{title}</h1>
    <p>{subtitle}</p>
  </div>
);

const BackButton = ({ onClick }) => (
  <button
    type="button"
    className="member-back-btn btn-3d"
    onClick={onClick}
  >
    <ArrowLeft size={19} />
    Back to Members
  </button>
);

const MembersList = () => {
  const [members, setMembers] = useState(initialMembers);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [packageFilter, setPackageFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [screen, setScreen] = useState("list");
  const [selectedMember, setSelectedMember] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const itemsPerPage = 10;

  const autoStatus = (paid, due) => {
    const p = Number(paid) || 0;
    const d = Number(due) || 0;
    if (p > 0 && d > 0) return "Partial";
    if (d === 0 && p > 0) return "Paid";
    return "Unpaid";
  };

  const getStatusClass = (status) => {
    if (status === "Paid") return "paid";
    if (status === "Partial") return "partial";
    return "not-paid";
  };

  const formatMemberId = (id) => `#${String(id).padStart(4, "0")}`;

  const handleResetFilters = () => {
    setSearchInput("");
    setSearchQuery("");
    setPackageFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      setMembers(prev => prev.filter(member => member.id !== id));
      if (selectedMember?.id === id) {
        setSelectedMember(null);
        setScreen("list");
      }
    }
  };

  const handleAddClick = () => {
    setSelectedMember(null);
    setFormData({
      ...emptyForm,
      joinDate: new Date().toLocaleDateString("en-US"),
      image: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 50) + 1}`
    });
    setScreen("add");
  };

  const handleEditClick = (member) => {
    setSelectedMember(member);
    setFormData({ ...member });
    setScreen("edit");
  };

  const handleViewClick = (member) => {
    setSelectedMember(member);
    setScreen("view");
  };

  const handleSaveForm = (e) => {
    e.preventDefault();

    const paidNum = Math.max(0, Number(formData.paid) || 0);
    const dueNum = Math.max(0, Number(formData.due) || 0);

    const cleaned = {
      ...formData,
      name: formData.name.trim(),
      paid: paidNum,
      due: dueNum,
      status: autoStatus(paidNum, dueNum)
    };

    if (screen === "add") {
      const nextId =
        members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1;
      setMembers(prev => [{ ...cleaned, id: nextId }, ...prev]);
      handleResetFilters();
    } else {
      setMembers(prev =>
        prev.map(member => (member.id === cleaned.id ? cleaned : member))
      );
      setSelectedMember(cleaned);
    }

    setScreen("list");
  };

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return members.filter(member => {
      const matchesPackage =
        packageFilter === "All" || member.package === packageFilter;
      const matchesStatus =
        statusFilter === "All" || member.status === statusFilter;

      if (!matchesPackage || !matchesStatus) return false;
      if (!q) return true;

      const formattedId = formatMemberId(member.id).toLowerCase();
      return (
        member.name.toLowerCase().includes(q) ||
        String(member.id).includes(q) ||
        formattedId.includes(q)
      );
    });
  }, [members, searchQuery, packageFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safePage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredMembers.slice(indexOfFirstItem, indexOfLastItem);

  const hasActiveFilters =
    searchQuery.trim() !== "" || packageFilter !== "All" || statusFilter !== "All";

  // ADD AND EDIT PAGE
  if (screen === "add" || screen === "edit") {
    return (
      <motion.div
        className="member-list-container member-full-screen"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <BackButton onClick={() => setScreen("list")} />

        <PageHeader
          title={screen === "add" ? "Add New Member" : "Edit Member"}
          subtitle={
            screen === "add"
              ? "Register a new member at KINETIX Fitness Club."
              : "Update the selected member's information."
          }
        />

        <div className="member-page-card">
          <div className="member-page-card-heading">
            <div className="member-heading-icon">
              <User size={24} />
            </div>
            <div>
              <h2>Member Information</h2>
              <p>Enter the member's personal and membership details.</p>
            </div>
          </div>

          <form onSubmit={handleSaveForm} className="member-form member-full-form">
            <div className="form-section-title">
              <User size={19} />
              Personal Information
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="member-name">Full Name</label>
                <input
                  id="member-name"
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="member-package">Membership Package</label>
                <select
                  id="member-package"
                  value={formData.package}
                  onChange={e => setFormData({ ...formData, package: e.target.value })}
                >
                  <option value="Gold Membership">Gold Membership</option>
                  <option value="Silver Membership">Silver Membership</option>
                  <option value="Platinum Membership">Platinum Membership</option>
                </select>
              </div>
            </div>

            <div className="form-section-title">
              <CalendarDays size={19} />
              Membership Dates
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="member-join-date">Joining Date</label>
                <input
                  id="member-join-date"
                  required
                  type="text"
                  value={formData.joinDate}
                  onChange={e => setFormData({ ...formData, joinDate: e.target.value })}
                  placeholder="MM/DD/YY"
                />
              </div>

              <div className="form-group">
                <label htmlFor="member-expire-date">Expiry Date</label>
                <input
                  id="member-expire-date"
                  required
                  type="text"
                  value={formData.expireDate}
                  onChange={e => setFormData({ ...formData, expireDate: e.target.value })}
                  placeholder="MM/DD/YY"
                />
              </div>
            </div>

            <div className="form-section-title">
              <CreditCard size={19} />
              Payment Information
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="member-paid">Paid Amount (PKR)</label>
                <input
                  id="member-paid"
                  required
                  type="number"
                  min="0"
                  value={formData.paid}
                  onChange={e => setFormData({ ...formData, paid: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="member-due">Due Amount (PKR)</label>
                <input
                  id="member-due"
                  required
                  type="number"
                  min="0"
                  value={formData.due}
                  onChange={e => setFormData({ ...formData, due: e.target.value })}
                />
              </div>
            </div>

            <div className="form-section-title">
              <ImageIcon size={19} />
              Profile Photo
            </div>

            <div className="form-group">
              <label htmlFor="member-image">Photo URL</label>
              <input
                id="member-image"
                required
                type="url"
                value={formData.image}
                onChange={e => setFormData({ ...formData, image: e.target.value })}
                placeholder="Enter image URL"
              />
            </div>

            <div className="member-form-actions">
              <button
                type="button"
                className="btn-outline btn-3d-dark"
                onClick={() => setScreen("list")}
              >
                Cancel
              </button>

              <button type="submit" className="btn-primary btn-3d">
                <Save size={18} />
                {screen === "add" ? "Save Member" : "Update Member"}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    );
  }

  // VIEW MEMBER PAGE
  if (screen === "view" && selectedMember) {
    const paidAmount = Number(selectedMember.paid) || 0;
    const dueAmount = Number(selectedMember.due) || 0;

    return (
      <motion.div
        className="member-list-container member-full-screen"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <BackButton onClick={() => setScreen("list")} />

        <PageHeader
          title="Member Details"
          subtitle="Complete membership and payment information."
        />

        <div className="member-detail-page">
          <div className="member-detail-banner">
            <img src={selectedMember.image} alt={selectedMember.name} />

            <div className="member-detail-identity">
              <h2>{selectedMember.name}</h2>
              <p>{selectedMember.package}</p>

              <span className={`status-badge ${getStatusClass(selectedMember.status)}`}>
                {selectedMember.status}
              </span>
            </div>

            <button
              type="button"
              className="member-detail-edit-btn btn-3d"
              onClick={() => handleEditClick(selectedMember)}
            >
              <Pencil size={18} />
              Edit Member
            </button>
          </div>

          <div className="member-detail-grid">
            <div className="member-detail-card">
              <span>Member ID</span>
              <strong>{formatMemberId(selectedMember.id)}</strong>
            </div>

            <div className="member-detail-card">
              <span>Membership Package</span>
              <strong>{selectedMember.package}</strong>
            </div>

            <div className="member-detail-card">
              <span>Joining Date</span>
              <strong>{selectedMember.joinDate}</strong>
            </div>

            <div className="member-detail-card">
              <span>Expiry Date</span>
              <strong>{selectedMember.expireDate}</strong>
            </div>

            <div className="member-detail-card">
              <span>Paid Amount</span>
              <strong className="text-green">
                PKR {paidAmount.toLocaleString()}
              </strong>
            </div>

            <div className="member-detail-card">
              <span>Due Amount</span>
              <strong className={dueAmount > 0 ? "text-red" : "text-green"}>
                PKR {dueAmount.toLocaleString()}
              </strong>
            </div>

            <div className="member-detail-card">
              <span>Payment Status</span>
              <strong
                className={
                  selectedMember.status === "Paid"
                    ? "text-green"
                    : selectedMember.status === "Partial"
                    ? "text-yellow"
                    : "text-red"
                }
              >
                {selectedMember.status}
              </strong>
            </div>

            <div className="member-detail-card">
              <span>Total Membership Fee</span>
              <strong>
                PKR {(paidAmount + dueAmount).toLocaleString()}
              </strong>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // MEMBERS LIST PAGE
  return (
    <motion.div
      className="member-list-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <PageHeader
        title="Members List"
        subtitle="Manage all your gym members, packages and payment statuses."
      />

      <div className="member-top-bar">
        <div className="search-box">
          <Search size={18} className="search-icon" />

          <input
            type="text"
            placeholder="Search by name or ID (e.g. #0001)"
            value={searchInput}
            onChange={e => {
              setSearchInput(e.target.value);
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />

          <button
            type="button"
            className="search-btn btn-3d-dark"
            onClick={() => {
              setSearchQuery(searchInput);
              setCurrentPage(1);
            }}
          >
            Search
          </button>
        </div>

        <button type="button" className="add-member-btn btn-3d" onClick={handleAddClick}>
          <Plus size={19} />
          Add Member
        </button>
      </div>

      {/* FIELD-BASED DATA EXTRACTOR / FILTER BAR */}
      <div className="member-filter-bar">
        <div className="filter-label">
          <Filter size={17} />
          <span>Filter by Field:</span>
        </div>

        <div className="filter-controls">
          <div className="filter-select-group">
            <label htmlFor="filter-package">Package</label>
            <select
              id="filter-package"
              className="filter-select"
              value={packageFilter}
              onChange={e => {
                setPackageFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Packages</option>
              <option value="Gold Membership">Gold Membership</option>
              <option value="Silver Membership">Silver Membership</option>
              <option value="Platinum Membership">Platinum Membership</option>
            </select>
          </div>

          <div className="filter-select-group">
            <label htmlFor="filter-status">Status</label>
            <select
              id="filter-status"
              className="filter-select"
              value={statusFilter}
              onChange={e => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Statuses</option>
              <option value="Paid">Paid</option>
              <option value="Partial">Partial</option>
              <option value="Unpaid">Unpaid</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              className="reset-filter-btn btn-3d-dark"
              onClick={handleResetFilters}
            >
              <RotateCcw size={15} />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="table-wrapper">
        <table className="member-table">
          <thead>
            <tr>
              <th>Sr No</th>
              <th>Photo</th>
              <th>Name</th>
              <th>Member ID</th>
              <th>Package</th>
              <th>Joining Date</th>
              <th>Expiry Date</th>
              <th>Paid</th>
              <th>Due</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <AnimatePresence>
              {currentItems.map((member, index) => {
                const srNo = indexOfFirstItem + index + 1;

                return (
                  <motion.tr
                    key={member.id}
                    className="table-row"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.02 }}
                  >
                    <td className="srno-cell">{srNo}</td>

                    <td>
                      <img
                        src={member.image}
                        alt={member.name}
                        className="member-avatar"
                      />
                    </td>

                    <td className="member-name">{member.name}</td>
                    <td className="member-id">{formatMemberId(member.id)}</td>
                    <td>{member.package}</td>
                    <td>{member.joinDate}</td>
                    <td>{member.expireDate}</td>
                    <td className="text-green">
                      PKR {(Number(member.paid) || 0).toLocaleString()}
                    </td>
                    <td className={(Number(member.due) || 0) > 0 ? "text-red" : ""}>
                      PKR {(Number(member.due) || 0).toLocaleString()}
                    </td>

                    <td>
                      <span className={`status-badge ${getStatusClass(member.status)}`}>
                        {member.status}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          type="button"
                          className="action-btn view btn-3d-icon"
                          title="View Member"
                          onClick={() => handleViewClick(member)}
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          type="button"
                          className="action-btn edit btn-3d-icon"
                          title="Edit Member"
                          onClick={() => handleEditClick(member)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          className="action-btn delete btn-3d-icon"
                          title="Delete Member"
                          onClick={() => handleDelete(member.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>

            {currentItems.length === 0 && (
              <tr>
                <td colSpan="11" className="empty-state">
                  <Users size={32} />
                  <p>No members found matching your search or filter criteria.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {filteredMembers.length > 0 && (
        <div className="pagination-bar">
          <span className="showing-text">
            Showing <strong>{indexOfFirstItem + 1}</strong> to{" "}
            <strong>{Math.min(indexOfLastItem, filteredMembers.length)}</strong> of{" "}
            <strong>{filteredMembers.length}</strong> members
          </span>

          <div className="pagination-controls">
            <button
              type="button"
              className="page-btn nav btn-3d-dark"
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              disabled={safePage === 1}
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
              <button
                key={n}
                type="button"
                className={`page-btn btn-3d-dark ${safePage === n ? "active" : ""}`}
                onClick={() => setCurrentPage(n)}
              >
                {n}
              </button>
            ))}

            <button
              type="button"
              className="page-btn nav btn-3d-dark"
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              disabled={safePage === totalPages}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default MembersList;