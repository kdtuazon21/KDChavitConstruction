/* ============================================================
   KDChavit Construction — Business Management System
   Main Application Controller
   Currency: Philippine Peso (₱ / PHP)
   ============================================================ */

const App = {

    // ── INIT ──
    init() {
        this.setDate();
        this.bindNavigation();
        this.bindSubTabs();
        this.bindSidebar();
        this.loadAllData();
        this.initCharts();
        this.buildGantt();
        this.buildSafetyHeatmap();
        this.buildIntegrations();
        this.buildPoolCalendar();
        this.updateBadgeCounts();
    },

    // ── HELPERS ──
    formatPeso(n) {
        if (typeof n === 'string') return n;
        return '₱' + Number(n).toLocaleString('en-PH', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    },

    formatPesoM(n) {
        if (n >= 1e9) return '₱' + (n / 1e9).toFixed(1) + 'B';
        if (n >= 1e6) return '₱' + (n / 1e6).toFixed(1) + 'M';
        if (n >= 1e3) return '₱' + (n / 1e3).toFixed(0) + 'K';
        return '₱' + n.toLocaleString('en-PH');
    },

    badge(text) {
        const cls = {
            'Active': 'badge-active', 'Approved': 'badge-approved', 'Pass': 'badge-pass', 'Paid': 'badge-paid',
            'Connected': 'badge-active', 'Online': 'badge-online', 'In Service': 'badge-active', 'Valid': 'badge-active',
            'Confirmed': 'badge-approved', 'Won': 'badge-approved', 'Completed': 'badge-active', 'Complete': 'badge-active',
            'Closed': 'badge-closed', 'Resolved': 'badge-active',
            'Pending': 'badge-pending', 'Under Review': 'badge-review', 'Conditional': 'badge-conditional',
            'Submitted': 'badge-submitted', 'Draft': 'badge-draft', 'Scheduled': 'badge-pending',
            'In Progress': 'badge-progress', 'Open': 'badge-open', 'Not Started': 'badge-draft',
            'Overdue': 'badge-overdue', 'Rejected': 'badge-rejected', 'Fail': 'badge-fail',
            'Critical': 'badge-critical', 'High': 'badge-high', 'Medium': 'badge-medium', 'Low': 'badge-low',
            'Expiring Soon': 'badge-pending', 'Under Maintenance': 'badge-pending', 'Offline': 'badge-draft',
            'Expired': 'badge-overdue', 'Lost': 'badge-overdue', 'Disconnected': 'badge-overdue',
            'Under Investigation': 'badge-pending', 'Mitigated': 'badge-active', 'Idle': 'badge-idle',
            'Closeout': 'badge-pending'
        };
        return `<span class="badge-status ${cls[text] || 'badge-draft'}">${text}</span>`;
    },

    actionBtns(id, type = 'item') {
        return `<button class="btn btn-sm btn-outline" onclick="App.viewItem('${type}', '${id}')" title="View"><i class="fas fa-eye"></i></button>
                <button class="btn btn-sm btn-outline" onclick="App.editItem('${type}', '${id}')" title="Edit"><i class="fas fa-edit"></i></button>`;
    },

    setDate() {
        const d = new Date();
        document.getElementById('currentDate').textContent = d.toLocaleDateString('en-PH', {
            weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
        });
        const dateInput = document.getElementById('dailyReportDate');
        if (dateInput) dateInput.value = d.toISOString().split('T')[0];
    },

    // ── NAVIGATION ──
    bindNavigation() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = item.dataset.tab;
                // Update nav
                document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
                item.classList.add('active');
                // Update content
                document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
                document.getElementById('tab-' + tab).classList.add('active');
                // Update breadcrumb
                document.getElementById('breadcrumbSection').textContent = item.querySelector('span').textContent;
                document.getElementById('breadcrumbPage').textContent = 'Overview';
                // Mobile close
                document.getElementById('sidebar').classList.remove('mobile-open');
            });
        });
    },

    bindSubTabs() {
        document.querySelectorAll('.sub-tabs').forEach(container => {
            container.querySelectorAll('.sub-tab').forEach(btn => {
                btn.addEventListener('click', () => {
                    const subtab = btn.dataset.subtab;
                    const parent = btn.closest('.tab-content');
                    // Update sub-tab buttons
                    container.querySelectorAll('.sub-tab').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    // Update sub-content
                    parent.querySelectorAll('.sub-content').forEach(c => c.classList.remove('active'));
                    document.getElementById('sub-' + subtab).classList.add('active');
                    // Update breadcrumb
                    document.getElementById('breadcrumbPage').textContent = btn.textContent;
                });
            });
        });
    },

    bindSidebar() {
        const sidebar = document.getElementById('sidebar');
        const sidebarArrow = document.getElementById('sidebarArrow');
        document.getElementById('sidebarToggle').addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            sidebarArrow.classList.toggle('fa-chevron-left');
            sidebarArrow.classList.toggle('fa-chevron-right');
        });
        document.getElementById('sidebarLogo').addEventListener('click', () => {
            if (sidebar.classList.contains('collapsed')) {
                sidebar.classList.remove('collapsed');
                sidebarArrow.classList.add('fa-chevron-left');
                sidebarArrow.classList.remove('fa-chevron-right');
            }
        });
        document.getElementById('mobileToggle').addEventListener('click', () => {
            sidebar.classList.toggle('mobile-open');
        });

        // Global search
        const searchInput = document.getElementById('globalSearch');
        if (searchInput) {
            searchInput.addEventListener('keyup', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch(searchInput.value);
                }
            });
        }
    },

    // ── MODALS ──
    openModal(id) {
        document.getElementById('modalBackdrop').classList.add('show');
        document.getElementById(id).classList.add('show');
    },

    closeAllModals() {
        document.getElementById('modalBackdrop').classList.remove('show');
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('show'));
    },

    // ── FORM HANDLERS ──
    saveBid() {
        const form = document.getElementById('bidForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Bid saved successfully!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveDailyReport() {
        const form = document.getElementById('dailyReportForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Daily Report submitted successfully!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveChangeOrder() {
        const form = document.getElementById('changeOrderForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Change Order submitted for review!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveRFI() {
        const form = document.getElementById('rfiForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ RFI submitted successfully!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveContract() {
        const form = document.getElementById('contractForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Contract saved successfully!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveRisk() {
        const form = document.getElementById('riskForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Risk added to register!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveEquipment() {
        const form = document.getElementById('equipmentForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Equipment added successfully!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveUser() {
        const form = document.getElementById('userForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ User created successfully!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveTask() {
        const form = document.getElementById('taskForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Task added to schedule!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveInspection() {
        const form = document.getElementById('inspectionForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Inspection report saved!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveIncident() {
        const form = document.getElementById('incidentForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('⚠ Incident report submitted!', 'warning');
        this.closeAllModals();
        form.reset();
    },

    saveQTO() {
        const form = document.getElementById('qtoForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ QTO entry saved successfully!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveQuote() {
        const form = document.getElementById('quoteForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Quote request sent to supplier!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveTender() {
        const form = document.getElementById('tenderForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Tender created and published!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveSubmittal() {
        const form = document.getElementById('submittalForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Submittal submitted for review!', 'success');
        this.closeAllModals();
        form.reset();
    },

    saveSafetyObs() {
        const form = document.getElementById('safetyObsForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Safety observation logged successfully!', 'success');
        this.closeAllModals();
        form.reset();
    },

    generatePayApp() {
        const form = document.getElementById('invoiceForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('📄 Generating pay application...', 'info');
        setTimeout(() => {
            this.showToast('✓ Pay Application PA-2026-XXX generated successfully!', 'success');
            this.closeAllModals();
            form.reset();
        }, 1500);
    },

    processPayable() {
        const form = document.getElementById('payableForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('💰 Processing payment...', 'info');
        setTimeout(() => {
            this.showToast('✓ Payment voucher created and queued for approval!', 'success');
            this.closeAllModals();
            form.reset();
        }, 1200);
    },

    scheduleMaintenance() {
        const form = document.getElementById('maintForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Maintenance work order created!', 'success');
        this.closeAllModals();
        form.reset();
    },

    sendTransmittal() {
        const form = document.getElementById('transmittalForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        this.showToast('✓ Transmittal sent successfully!', 'success');
        this.closeAllModals();
        form.reset();
    },

    editRole(roleType) {
        const roleData = {
            admin: { name: 'System Administrator', desc: 'Full system access', perms: { DashView: true, DashExport: true, PreconView: true, PreconCreate: true, PreconEdit: true, PreconDelete: true, ProjView: true, ProjCreate: true, ProjEdit: true, ProjApprove: true, FieldView: true, FieldCreate: true, FieldEdit: true, FieldApprove: true, FinView: true, FinCreate: true, FinEdit: true, FinApprove: true, DocView: true, DocUpload: true, DocDelete: true, ResView: true, ResManage: true, AdminView: true, AdminManage: true } },
            pm: { name: 'Project Manager', desc: 'Manage assigned projects', perms: { DashView: true, DashExport: true, PreconView: true, PreconCreate: true, PreconEdit: true, PreconDelete: false, ProjView: true, ProjCreate: true, ProjEdit: true, ProjApprove: true, FieldView: true, FieldCreate: true, FieldEdit: true, FieldApprove: true, FinView: true, FinCreate: true, FinEdit: false, FinApprove: false, DocView: true, DocUpload: true, DocDelete: false, ResView: true, ResManage: true, AdminView: false, AdminManage: false } },
            foreman: { name: 'Foreman', desc: 'Field operations only', perms: { DashView: true, DashExport: false, PreconView: true, PreconCreate: false, PreconEdit: false, PreconDelete: false, ProjView: true, ProjCreate: false, ProjEdit: false, ProjApprove: false, FieldView: true, FieldCreate: true, FieldEdit: true, FieldApprove: false, FinView: false, FinCreate: false, FinEdit: false, FinApprove: false, DocView: true, DocUpload: true, DocDelete: false, ResView: true, ResManage: false, AdminView: false, AdminManage: false } },
            accountant: { name: 'Accountant', desc: 'Financial module access', perms: { DashView: true, DashExport: true, PreconView: true, PreconCreate: false, PreconEdit: false, PreconDelete: false, ProjView: true, ProjCreate: false, ProjEdit: false, ProjApprove: false, FieldView: false, FieldCreate: false, FieldEdit: false, FieldApprove: false, FinView: true, FinCreate: true, FinEdit: true, FinApprove: true, DocView: true, DocUpload: true, DocDelete: false, ResView: false, ResManage: false, AdminView: false, AdminManage: false } }
        };
        const role = roleData[roleType];
        if (!role) return;
        this.closeAllModals();
        setTimeout(() => {
            document.getElementById('roleEditTitle').textContent = `Edit Role: ${role.name}`;
            document.getElementById('roleEditName').value = role.name;
            document.getElementById('roleEditDesc').value = role.desc;
            Object.keys(role.perms).forEach(key => {
                const cb = document.getElementById('perm' + key);
                if (cb) cb.checked = role.perms[key];
            });
            this._editingRole = roleType;
            this.openModal('roleEditModal');
        }, 100);
    },

    saveRolePermissions() {
        const name = document.getElementById('roleEditName').value;
        if (!name) { this.showToast('Please enter a role name', 'error'); return; }
        this.showToast(`✓ Permissions for "${name}" saved successfully!`, 'success');
        this.closeAllModals();
    },

    createNewRole() {
        this.closeAllModals();
        setTimeout(() => {
            this.openModal('newRoleModal');
        }, 100);
    },

    saveNewRole() {
        const form = document.getElementById('newRoleForm');
        if (!form.checkValidity()) { form.reportValidity(); return; }
        const name = document.getElementById('newRoleName').value;
        this.showToast(`✓ Role "${name}" created successfully!`, 'success');
        this.closeAllModals();
        form.reset();
    },

    // ── ACTION HANDLERS ──
    viewItem(type, id) {
        this.showToast(`📄 Opening ${type} #${id}...`, 'info');
        // In production: navigate to detail view or open view modal
    },

    editItem(type, id) {
        this.showToast(`✏ Editing ${type} #${id}...`, 'info');
        // In production: populate form and open edit modal
    },

    deleteItem(type, id) {
        if (confirm(`Are you sure you want to delete this ${type}?`)) {
            this.showToast(`✓ ${type} deleted successfully!`, 'success');
            // In production: call API to delete and refresh table
        }
    },

    // ── EXPORT HANDLER ──
    exportData(format = 'Excel') {
        this.showToast(`📊 Exporting to ${format}...`, 'info');
        setTimeout(() => {
            this.showToast(`✓ Export completed!`, 'success');
        }, 1500);
    },

    // ── SEARCH HANDLER ──
    performSearch(query) {
        if (!query || query.length < 2) return;
        this.showToast(`🔍 Searching for: "${query}"...`, 'info');
        // In production: filter tables or call search API
    },

    // ── DOCUMENT UPLOAD ──
    uploadDocument() {
        this.openModal('docUploadModal');
    },

    saveDocument() {
        const form = document.getElementById('docUploadForm');
        if (!form.checkValidity()) { form.reportValidity(); return; }
        const title = document.getElementById('docTitle').value;
        this.showToast('📤 Uploading document...', 'info');
        setTimeout(() => {
            this.showToast(`✓ "${title}" uploaded successfully!`, 'success');
            this.closeAllModals();
            form.reset();
        }, 1500);
    },

    // ── BIM MODEL LOADER ──
    loadBIMModel() {
        const form = document.getElementById('bimUploadForm');
        if (form) {
            if (!form.checkValidity()) { form.reportValidity(); return; }
            const modelName = document.getElementById('bimModelName').value;
            this.showToast('🏗 Loading BIM model...', 'info');
            setTimeout(() => {
                this.showToast(`✓ "${modelName}" loaded successfully!`, 'success');
                this.closeAllModals();
                form.reset();
                this.animateBIMViewer();
            }, 2000);
        } else {
            this.openModal('bimUploadModal');
        }
    },

    animateBIMViewer() {
        const floors = document.querySelectorAll('.bim-floor');
        floors.forEach((f, i) => {
            setTimeout(() => f.classList.add('loaded'), i * 150);
        });
    },

    toggleBIMView(mode) {
        const labels = { '3d': '3D Visualization', '4d': '4D Schedule Link', '5d': '5D Cost View' };
        this.showToast(`🔄 Switching to ${labels[mode]} mode...`, 'info');
    },

    bimZoom(dir) {
        this.showToast(`🔍 ${dir === 'in' ? 'Zooming in' : 'Zooming out'}...`, 'info');
    },

    bimReset() {
        this.showToast('🔄 View reset to default', 'info');
    },

    // ── CLASH DETECTION ──
    runClashDetection() {
        this.showToast('🔄 Running automated clash detection...', 'info');
        setTimeout(() => {
            this.showToast('✓ Clash detection complete! 3 new clashes found.', 'success');
        }, 2000);
    },

    // ── SETTINGS SAVE ──
    saveSettings() {
        this.showToast('✓ System settings saved successfully!', 'success');
    },

    // ── TOAST NOTIFICATIONS ──
    showToast(msg, type = 'success') {
        const colors = {
            success: '#27ae60',
            info: '#3498db',
            warning: '#f39c12',
            error: '#e74c3c'
        };
        
        let toast = document.createElement('div');
        toast.style.cssText = `position:fixed;bottom:24px;right:24px;background:${colors[type]};color:#fff;padding:12px 24px;border-radius:8px;font-size:0.85rem;font-weight:600;z-index:9999;box-shadow:0 4px 12px rgba(0,0,0,0.15);animation:fadeIn 0.3s ease;max-width:400px`;
        toast.textContent = msg;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    // ── POPULATE TABLES ──
    fillTable(tableId, rows, columns) {
        const tbody = document.querySelector(`#${tableId} tbody`);
        if (!tbody) return;
        tbody.innerHTML = rows.map(r => '<tr>' + columns.map(c => `<td>${c(r)}</td>`).join('') + '</tr>').join('');
    },

    loadAllData() {
        const D = SampleData;

        // Dashboard - Compliance
        this.fillTable('complianceTable', D.compliance, [
            r => r.item, r => r.type, r => r.expiry, r => this.badge(r.status)
        ]);

        // Dashboard - Risk Projects
        this.fillTable('riskProjectsTable', D.riskProjects, [
            r => `<strong>${r.project}</strong>`, r => r.location, r => r.budget,
            r => `<strong>${r.cpi}</strong>`, r => `<strong>${r.spi}</strong>`,
            r => this.badge(r.risk), r => r.recommendation
        ]);

        // Bids
        this.fillTable('bidsTable', D.bids, [
            r => r.id, r => r.project, r => r.client,
            r => this.formatPeso(r.estimated), r => this.formatPeso(r.bidPrice),
            r => r.margin, r => r.due, r => this.badge(r.status), r => this.actionBtns(r.id)
        ]);

        // QTO
        this.fillTable('qtoTable', D.qto, [
            r => r.item, r => r.desc, r => r.unit,
            r => r.qty.toLocaleString('en-PH'), r => this.formatPeso(r.unitCost),
            r => this.formatPeso(r.total), r => r.project
        ]);

        // Quotes
        this.fillTable('quotesTable', D.quotes, [
            r => r.id, r => r.supplier, r => r.category,
            r => this.formatPeso(r.amount), r => r.validity,
            r => this.badge(r.status), r => this.actionBtns(r.id)
        ]);

        // Tenders
        this.fillTable('tendersTable', D.tenders, [
            r => r.id, r => r.project, r => r.scope,
            r => r.issued, r => r.closes, r => r.proposals,
            r => this.badge(r.status), r => this.actionBtns(r.id)
        ]);

        // Tasks
        this.fillTable('tasksTable', D.tasks, [
            r => r.wbs, r => r.name, r => r.start, r => r.end,
            r => r.duration, r => `<div style="display:flex;align-items:center;gap:8px"><div style="flex:1;height:6px;background:#ecf0f1;border-radius:3px"><div style="width:${r.progress}%;height:100%;background:${r.color};border-radius:3px"></div></div><span style="font-size:0.75rem;font-weight:700">${r.progress}%</span></div>`,
            r => r.resources, r => this.badge(r.status)
        ]);

        // Cost Table
        this.fillTable('costTable', D.projects.filter(p => p.status === 'Active').slice(0, 8), [
            r => r.name,
            r => this.formatPesoM(r.budget),
            r => this.formatPesoM(r.actual),
            r => { const v = r.budget * (r.progress / 100) - r.actual; return `<span style="color:${v >= 0 ? '#27ae60' : '#e74c3c'}">${this.formatPesoM(Math.abs(v))}</span>`; },
            r => `<strong style="color:${r.cpi >= 1 ? '#27ae60' : '#e74c3c'}">${r.cpi.toFixed(2)}</strong>`,
            r => `<strong style="color:${r.spi >= 1 ? '#27ae60' : r.spi >= 0.95 ? '#f39c12' : '#e74c3c'}">${r.spi.toFixed(2)}</strong>`,
            r => this.formatPesoM(r.actual / r.cpi),
            r => this.badge(r.cpi >= 1 ? 'On Track' : 'At Risk')
        ]);

        // Change Orders
        this.fillTable('changeOrdersTable', D.changeOrders, [
            r => r.id, r => r.project, r => r.desc,
            r => this.formatPeso(r.cost), r => r.schedule,
            r => r.requestedBy, r => this.badge(r.status), r => this.actionBtns(r.id)
        ]);

        // Timesheets, 'Inspection'
        this.fillTable('timesheetsTable', D.timesheets, [
            r => r.employee, r => r.project, r => r.date,
            r => r.hours, r => r.costCode, r => r.ot,
            r => r.supervisor, r => this.badge(r.status)
        ]);

        // Inspections
        this.fillTable('inspectionsTable', D.inspections, [
            r => r.id, r => r.type, r => r.project, r => r.date,
            r => r.inspector, r => this.badge(r.result), r => this.actionBtns(r.id)
        ]);

        // Incidents
        this.fillTable('incidentsTable', D.incidents, [
            r => r.id, r => r.project, r => r.date,
            r => r.type, r => this.badge(r.severity), r => this.badge(r.status)
        ]);

        // Safety Observations
        this.fillTable('safetyObsTable', D.safetyObs, [
            r => r.id, r => r.project, r => r.hazard, r => r.reportedBy,
            r => r.date, r => r.action, r => r.assignedTo,
            r => r.due, r => this.badge(r.status)
        ]);

        // RFIs
        this.fillTable('rfisTable', D.rfis, [
            r => r.id, r => r.project, r => r.subject, r => r.from,
            r => r.to, r => r.sent, r => r.due, r => this.badge(r.status)
        ]);

        // Submittals
        this.fillTable('submittalsTable', D.submittals, [
            r => r.id, r => r.project, r => r.desc, r => r.spec,
            r => r.submitted, r => r.reviewer, r => r.version, r => this.badge(r.status)
        ]);

        // Prime Contracts
        this.fillTable('primeContractsTable', D.primeContracts, [
            r => r.id, r => r.project, r => r.owner,
            r => this.formatPeso(r.amount), r => this.formatPeso(r.billed),
            r => this.formatPeso(r.retainage), r => this.badge(r.status),
            r => this.actionBtns(r.id, 'contract')
        ]);

        // Subcontracts
        this.fillTable('subContractsTable', D.subContracts, [
            r => r.id, r => r.subcontractor, r => r.scope,
            r => this.formatPeso(r.amount), r => this.formatPeso(r.paid),
            r => r.insurance, r => this.badge(r.status),
            r => this.actionBtns(r.id, 'subcontract')
        ]);

        // Receivables
        this.fillTable('receivablesTable', D.receivables, [
            r => r.id, r => r.project, r => r.period,
            r => this.formatPeso(r.amount), r => this.formatPeso(r.retainage),
            r => this.formatPeso(r.net), r => this.badge(r.status)
        ]);

        // Payables
        this.fillTable('payablesTable', D.payables, [
            r => r.id, r => r.subcontractor, r => r.project,
            r => this.formatPeso(r.amount), r => r.due,
            r => r.lienWaiver, r => this.badge(r.status)
        ]);

        // Risk Register
        this.fillTable('riskTable', D.risks, [
            r => r.id, r => r.project, r => r.category, r => r.desc,
            r => this.badge(r.probability), r => this.badge(r.impact),
            r => `<strong>${r.score}</strong>`, r => r.mitigation,
            r => r.owner, r => this.badge(r.status)
        ]);

        // Documents
        this.fillTable('documentsTable', D.documents, [
            r => r.id, r => r.title, r => r.category, r => r.project,
            r => r.rev, r => r.uploadedBy, r => r.date, r => r.size,
            r => this.actionBtns(r.id)
        ]);

        // Transmittals
        this.fillTable('transmittalsTable', D.transmittals, [
            r => r.id, r => r.to, r => r.project, r => r.desc,
            r => r.docs, r => r.sent, r => r.ack
        ]);

        // Clashes
        this.fillTable('clashesTable', D.clashes, [
            r => r.id, r => r.discA, r => r.discB, r => r.type,
            r => r.location, r => this.badge(r.severity),
            r => r.assignedTo, r => this.badge(r.status)
        ]);

        // BIM Elements
        this.fillTable('bimElementsTable', D.bimElements, [
            r => r.id, r => r.category, r => r.level, r => r.material,
            r => r.wbs, r => this.formatPeso(r.cost), r => this.badge(r.status)
        ]);

        // Equipment
        this.fillTable('equipmentTable', D.equipment, [
            r => r.id, r => r.type, r => r.make, r => r.location,
            r => r.hours.toLocaleString('en-PH'),
            r => this.badge(r.gps),
            r => `<span style="color:${r.nextPM === 'Overdue' ? '#e74c3c' : 'inherit'};font-weight:${r.nextPM === 'Overdue' ? '700' : '400'}">${r.nextPM}</span>`,
            r => this.badge(r.status)
        ]);

        // Maintenance
        this.fillTable('maintenanceTable', D.maintenance, [
            r => r.id, r => r.equipment, r => r.type, r => r.desc,
            r => r.scheduled, r => r.tech,
            r => this.formatPeso(r.cost), r => this.badge(r.status)
        ]);

        // Reservations, 'User'
        this.fillTable('reservationsTable', D.reservations, [
            r => r.id, r => r.equipment, r => r.project,
            r => r.from, r => r.to, r => r.requestedBy, r => this.badge(r.status)
        ]);

        // Users
        this.fillTable('usersTable', D.users, [
            r => r.id, r => r.name, r => r.email, r => r.role,
            r => r.dept, r => r.projects, r => r.lastLogin,
            r => this.badge(r.status), r => this.actionBtns(r.id)
        ]);

        // Audit Log
        this.fillTable('auditTable', D.auditLog, [
            r => r.timestamp, r => r.user, r => r.action,
            r => r.module, r => r.details, r => r.ip
        ]);
    },

    // ── CHARTS ──
    initCharts() {
        const CD = SampleData.chartData;

        // Project Status Doughnut
        new Chart(document.getElementById('chartProjectStatus'), {
            type: 'doughnut',
            data: {
                labels: CD.projectStatus.labels,
                datasets: [{ data: CD.projectStatus.data, backgroundColor: CD.projectStatus.colors, borderWidth: 0, hoverOffset: 8 }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true, font: { size: 12, family: 'Inter' } } }
                },
                cutout: '65%'
            }
        });

        // Monthly Revenue vs Expenses
        new Chart(document.getElementById('chartRevenue'), {
            type: 'bar',
            data: {
                labels: CD.monthlyRevenue.labels,
                datasets: [
                    { label: 'Revenue (₱M)', data: CD.monthlyRevenue.revenue, backgroundColor: 'rgba(39,174,96,0.75)', borderRadius: 6 },
                    { label: 'Expenses (₱M)', data: CD.monthlyRevenue.expenses, backgroundColor: 'rgba(231,76,60,0.65)', borderRadius: 6 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'top', labels: { padding: 16, usePointStyle: true, font: { size: 12, family: 'Inter' } } }
                },
                scales: {
                    y: { beginAtZero: true, ticks: { callback: v => '₱' + v + 'M' } }
                }
            }
        });

        // Budget vs Actual
        const ctxBA = document.getElementById('chartBudgetActual');
        if (ctxBA) {
            new Chart(ctxBA, {
                type: 'bar',
                data: {
                    labels: CD.budgetActual.labels,
                    datasets: [
                        { label: 'Budget (₱M)', data: CD.budgetActual.budget, backgroundColor: 'rgba(52,152,219,0.7)', borderRadius: 6 },
                        { label: 'Actual (₱M)', data: CD.budgetActual.actual, backgroundColor: 'rgba(243,156,18,0.7)', borderRadius: 6 }
                    ]
                },
                options: {
                    responsive: true, maintainAspectRatio: false, indexAxis: 'y',
                    plugins: { legend: { position: 'top', labels: { usePointStyle: true, font: { size: 11, family: 'Inter' } } } },
                    scales: { x: { ticks: { callback: v => '₱' + v + 'M' } } }
                }
            });
        }

        // EVM Chart
        const ctxEVM = document.getElementById('chartEVM');
        if (ctxEVM) {
            new Chart(ctxEVM, {
                type: 'line',
                data: {
                    labels: CD.evm.labels,
                    datasets: [
                        { label: 'Planned Value (PV)', data: CD.evm.pv, borderColor: '#3498db', backgroundColor: 'rgba(52,152,219,0.08)', fill: true, tension: 0.3, pointRadius: 4 },
                        { label: 'Earned Value (EV)', data: CD.evm.ev, borderColor: '#27ae60', backgroundColor: 'rgba(39,174,96,0.08)', fill: true, tension: 0.3, pointRadius: 4 },
                        { label: 'Actual Cost (AC)', data: CD.evm.ac, borderColor: '#e74c3c', backgroundColor: 'rgba(231,76,60,0.08)', fill: true, tension: 0.3, pointRadius: 4 }
                    ]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { position: 'top', labels: { usePointStyle: true, font: { size: 11, family: 'Inter' } } } },
                    scales: { y: { ticks: { callback: v => '₱' + v + 'M' } } }
                }
            });
        }
    },

    // ── GANTT CHART ──
    buildGantt() {
        const container = document.getElementById('ganttChart');
        if (!container) return;

        const tasks = SampleData.tasks;
        const minDate = new Date('2025-03-01');
        const maxDate = new Date('2027-01-01');
        const totalDays = (maxDate - minDate) / (1000 * 60 * 60 * 24);

        let html = '';
        tasks.forEach(t => {
            const start = new Date(t.start);
            const end = new Date(t.end);
            const left = ((start - minDate) / (1000 * 60 * 60 * 24) / totalDays * 100);
            const width = ((end - start) / (1000 * 60 * 60 * 24) / totalDays * 100);

            html += `<div class="gantt-row">
                <div class="gantt-label" title="${t.name}">${t.wbs} ${t.name}</div>
                <div class="gantt-bar-container">
                    <div class="gantt-bar" style="left:${left}%;width:${width}%;background:${t.color}" title="${t.name}: ${t.progress}%">${t.progress}%</div>
                </div>
            </div>`;
        });

        container.innerHTML = html;
    },

    // ── SAFETY HEATMAP ──
    buildSafetyHeatmap() {
        const container = document.getElementById('safetyHeatmap');
        if (!container) return;

        container.innerHTML = SampleData.safetyHeatmap.map(s => `
            <div class="heatmap-item heatmap-${s.level}">
                <span class="site-name">${s.site}</span>
                <span class="incident-count">${s.incidents}</span>
                <span class="incident-label">incidents (MTD)</span>
            </div>
        `).join('');
    },

    // ── INTEGRATIONS ──
    buildIntegrations() {
        const container = document.getElementById('integrationsGrid');
        if (!container) return;

        container.innerHTML = SampleData.integrations.map(ig => `
            <div class="integration-card">
                <div class="integration-icon" style="background:${ig.color}15;color:${ig.color}">
                    <i class="${ig.icon}"></i>
                </div>
                <div class="integration-info">
                    <h4>${ig.name}</h4>
                    <p>${ig.desc}</p>
                    <div class="integration-status">${this.badge(ig.status)}</div>
                </div>
            </div>
        `).join('');
    },

    // ── POOL CALENDAR ──
    buildPoolCalendar() {
        const container = document.getElementById('poolCalendar');
        if (!container) return;

        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        let html = days.map(d => `<div class="pool-day header">${d}</div>`).join('');

        // Simple March 2026 calendar
        const firstDay = 0; // March 1, 2026 is a Sunday
        const daysInMonth = 31;
        const reservedDays = [2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 25, 26, 27];
        const partialDays = [23, 24, 30];

        for (let i = 0; i < firstDay; i++) {
            html += `<div class="pool-day"></div>`;
        }
        for (let d = 1; d <= daysInMonth; d++) {
            let cls = 'available';
            if (reservedDays.includes(d)) cls = 'reserved';
            else if (partialDays.includes(d)) cls = 'partial';
            html += `<div class="pool-day ${cls}">${d}</div>`;
        }

        container.innerHTML = html;
    },

    // ── NOTIFICATIONS ──
    openNotifications() {
        this.openModal('notificationsModal');
        const container = document.getElementById('notificationsList');
        const notifications = D.notifications;
        
        if (notifications.length === 0) {
            container.innerHTML = '<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No notifications</div>';
            return;
        }

        let html = '';
        notifications.forEach(n => {
            const iconMap = {
                approval: 'fa-check-circle',
                alert: 'fa-exclamation-triangle',
                update: 'fa-info-circle',
                document: 'fa-file-alt',
                system: 'fa-cog'
            };
            const icon = iconMap[n.type] || 'fa-bell';
            const bgClass = n.read ? 'notif-read' : 'notif-unread';
            const priorityBadge = n.priority === 'high' ? '<span class="priority-badge">HIGH</span>' : '';
            
            html += `
                <div class="notification-item ${bgClass}" onclick="App.markNotificationRead(${n.id})">
                    <div style="display: flex; align-items: start; gap: 12px; padding: 1rem; border-bottom: 1px solid var(--border); cursor: pointer;">
                        <i class="fas ${icon}" style="color: var(--primary); margin-top: 4px;"></i>
                        <div style="flex: 1;">
                            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 4px;">
                                <strong style="font-size: 0.875rem;">${n.title}</strong>
                                ${priorityBadge}
                            </div>
                            <p style="margin: 4px 0; font-size: 0.8rem; color: var(--text-muted);">${n.msg}</p>
                            <div style="display: flex; justify-content: space-between; margin-top: 6px;">
                                <span style="font-size: 0.75rem; color: var(--primary);">${n.project}</span>
                                <span style="font-size: 0.75rem; color: var(--text-muted);">${n.time}</span>
                            </div>
                        </div>
                        ${!n.read ? '<div style="width: 8px; height: 8px; background: var(--primary); border-radius: 50%; margin-top: 6px;"></div>' : ''}
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
        this.updateBadgeCounts();
    },

    markNotificationRead(id) {
        const notif = D.notifications.find(n => n.id === id);
        if (notif) notif.read = true;
        this.openNotifications(); // Refresh
    },

    markAllNotificationsRead() {
        D.notifications.forEach(n => n.read = true);
        this.openNotifications(); // Refresh
    },

    // ── MESSAGES ──
    openMessages() {
        this.openModal('messagesModal');
        const listContainer = document.getElementById('messagesList');
        const messages = D.messages;
        
        if (messages.length === 0) {
            listContainer.innerHTML = '<div style="padding: 1rem; text-align: center; color: var(--text-muted);">No messages</div>';
            return;
        }

        let html = '';
        messages.forEach(m => {
            const readClass = m.read ? 'msg-read' : 'msg-unread';
            const priorityIcon = m.priority ? '<i class="fas fa-star" style="color: var(--warning); font-size: 0.7rem; margin-left: 4px;"></i>' : '';
            
            html += `
                <div class="message-item ${readClass}" onclick="App.viewMessage(${m.id})" style="padding: 12px; border-bottom: 1px solid var(--border); cursor: pointer; transition: background 0.2s;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 4px;">
                        <strong style="font-size: 0.8rem;">${m.from}</strong>
                        ${priorityIcon}
                    </div>
                    <div style="font-size: 0.75rem; margin-bottom: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${m.subject}</div>
                    <div style="font-size: 0.7rem; color: var(--text-muted);">${m.time}</div>
                    ${!m.read ? '<div style="width: 6px; height: 6px; background: var(--primary); border-radius: 50%; position: absolute; top: 16px; right: 12px;"></div>' : ''}
                </div>
            `;
        });
        
        listContainer.innerHTML = html;
        this.updateBadgeCounts();
    },

    viewMessage(id) {
        const message = D.messages.find(m => m.id === id);
        if (!message) return;
        
        message.read = true;
        const contentContainer = document.getElementById('messageContent');
        
        const priorityBadge = message.priority ? '<span class="priority-badge">PRIORITY</span>' : '';
        
        contentContainer.innerHTML = `
            <div style="border-bottom: 1px solid var(--border); padding-bottom: 1rem; margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                    <h4 style="margin: 0;">${message.subject}</h4>
                    ${priorityBadge}
                </div>
                <div style="display: flex; gap: 12px; font-size: 0.85rem; color: var(--text-muted);">
                    <span><i class="fas fa-user"></i> ${message.from}</span>
                    <span><i class="fas fa-clock"></i> ${message.time}</span>
                </div>
            </div>
            <div style="line-height: 1.6; white-space: pre-wrap;">${message.body}</div>
            <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border);">
                <button class="btn btn-sm btn-outline" onclick="App.openNewMessageModal()"><i class="fas fa-reply"></i> Reply</button>
                <button class="btn btn-sm btn-outline" onclick="App.showToast('Message archived', 'success')"><i class="fas fa-archive"></i> Archive</button>
            </div>
        `;
        
        this.openMessages(); // Refresh list to show as read
    },

    openNewMessageModal() {
        this.closeAllModals();
        this.openModal('newMessageModal');
    },

    sendMessage() {
        const recipient = document.getElementById('msgRecipient').value;
        const subject = document.getElementById('msgSubject').value;
        const body = document.getElementById('msgBody').value;
        const priority = document.getElementById('msgPriority').checked;
        
        if (!recipient || !subject || !body) {
            this.showToast('Please fill all required fields', 'error');
            return;
        }
        
        // Add to messages (simulated)
        const newMsg = {
            id: D.messages.length + 1,
            from: 'You',
            subject: `Re: ${subject}`,
            body: body,
            time: 'Just now',
            read: true,
            priority: priority
        };
        
        this.showToast('Message sent successfully!', 'success');
        document.getElementById('newMessageForm').reset();
        this.closeAllModals();
    },

    updateBadgeCounts() {
        const unreadNotifications = D.notifications.filter(n => !n.read).length;
        const unreadMessages = D.messages.filter(m => !m.read).length;
        
        const notifBadge = document.getElementById('notificationBadge');
        const msgBadge = document.getElementById('messageBadge');
        
        if (notifBadge) {
            notifBadge.textContent = unreadNotifications;
            notifBadge.style.display = unreadNotifications > 0 ? 'flex' : 'none';
        }
        
        if (msgBadge) {
            msgBadge.textContent = unreadMessages;
            msgBadge.style.display = unreadMessages > 0 ? 'flex' : 'none';
        }
    }
};

// ── BOOT ──
document.addEventListener('DOMContentLoaded', () => App.init());
