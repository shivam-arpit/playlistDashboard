document.addEventListener("DOMContentLoaded", () => {
  console.log("Playlist Dashboard Loaded ✅");

  // -----------------------------
  // Core data
  // -----------------------------
  const dropdownData = [
    { stream: "Hindi", channel: "TV9 Bangla", platform: "CTV" },
    { stream: "Bangali", channel: "TV9 Marathi", platform: "Mobile" },
    { stream: "Marathi", channel: "TV9 Bharatvarsh", platform: "CTV" }
  ];

  let samplePlaylists = [
    {
      id: "PL001",
      tournament: "World Championship",
      name: "TV9 Bangla_15-01_Hindi_CTV",
      identity: "WC_Final_Hindi",
      version: "1.0",
      date: "2024-01-15",
      startTime: "06:00:00",
      matchNumber: "M001",
      matchDetails: "Team A vs Team B",
      stream: "Hindi",
      status: ""
    },
    {
      id: "PL002",
      tournament: "Summer Cup",
      name: "TV9 Marathi_16-01_Bangali_Mobile",
      identity: "SC_Semi_Bangali",
      version: "1.1",
      date: "2024-01-16",
      startTime: "07:00:00",
      matchNumber: "M002",
      matchDetails: "Team C vs Team D",
      stream: "Bangali",
      status: ""
    }
  ];

  // Sample data for auto playlist
  const autoPlaylistData = [
    {
      advertiser: "Coca Cola",
      brand: "Coca Cola",
      title: "Summer Refresh Campaign",
      creativeId: "CC_2024_001",
      duration: "00:30",
      timeBandIn: "06:00:00",
      timeBandOut: "23:59:59",
      spotType: "Commercial",
      placementId: "PLM_CC_001",
      occurrenceId: "OCC_001",
      stream: "Hindi",
      dealId: "DEAL_CC_2024",
      updatedBy: "user1",
      updatedAt: "2024-01-15 10:30:00"
    },
    {
      advertiser: "Nike",
      brand: "Nike Air",
      title: "Just Do It Campaign",
      creativeId: "NK_2024_001",
      duration: "00:45",
      timeBandIn: "09:00:00",
      timeBandOut: "22:00:00",
      spotType: "Commercial",
      placementId: "PLM_NK_001",
      occurrenceId: "OCC_002",
      stream: "Hindi",
      dealId: "DEAL_NK_2024",
      updatedBy: "user2",
      updatedAt: "2024-01-15 11:15:00"
    },
    {
      advertiser: "Apple",
      brand: "iPhone",
      title: "iPhone 15 Launch",
      creativeId: "AP_2024_001",
      duration: "01:00",
      timeBandIn: "18:00:00",
      timeBandOut: "23:00:00",
      spotType: "Promo",
      placementId: "PLM_AP_001",
      occurrenceId: "OCC_003",
      stream: "Bangali",
      dealId: "DEAL_AP_2024",
      updatedBy: "user3",
      updatedAt: "2024-01-15 14:20:00"
    }
  ];

  // -----------------------------
  // Page routing
  // -----------------------------
  const currentPage = getCurrentPage();
  if (currentPage === 'dashboard') initializeDashboard();
  if (currentPage === 'create') initializeCreatePlaylist();

  function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('create-playlist.html')) return 'create';
    if (path.includes('index.html') || path === '/' || path.endsWith('/')) return 'dashboard';
    return 'dashboard';
  }

  // -----------------------------
  // DASHBOARD INIT
  // -----------------------------
  function initializeDashboard() {
    initializeFilterDropdowns();
    populatePlaylistTable();
    setupDashboardEventListeners();
    setupSearch();
  }

  // -----------------------------
  // CREATE PLAYLIST INIT
  // -----------------------------
  function initializeCreatePlaylist() {
    initializeFormDropdowns();
    setupCreatePlaylistEventListeners();
    setDefaultDate();
    setupAccordionAndLayouts();
  }

  // -----------------------------
  // FILTERS
  // -----------------------------
  function initializeFilterDropdowns() {
    const streamFilter = document.getElementById("streamSelect");
    const platformFilter = document.getElementById("platformSelect");
    const playlistIdFilter = document.getElementById("playlistIdSelect");

    if (streamFilter) {
      streamFilter.innerHTML = "<option value=''>Stream</option>";
      const uniqueStreams = [...new Set(dropdownData.map(item => item.stream))];
      uniqueStreams.forEach(stream => {
        const o = document.createElement("option");
        o.value = stream;
        o.textContent = stream;
        streamFilter.appendChild(o);
      });
    }

    if (platformFilter) {
      platformFilter.innerHTML = "<option value=''>Platform</option>";
      const uniquePlatforms = [...new Set(dropdownData.map(item => item.platform).filter(Boolean))];
      uniquePlatforms.forEach(platform => {
        const o = document.createElement("option");
        o.value = platform;
        o.textContent = platform;
        platformFilter.appendChild(o);
      });
    }

    if (playlistIdFilter) {
      playlistIdFilter.innerHTML = "<option value=''>Playlist ID</option>";
      samplePlaylists.forEach(pl => {
        const o = document.createElement("option");
        o.value = pl.id;
        o.textContent = pl.id;
        playlistIdFilter.appendChild(o);
      });
    }
  }

  // -----------------------------
  // FORM DROPDOWNS
  // -----------------------------
  function initializeFormDropdowns() {
    const streamSelect = document.getElementById("streamSelect");
    const channelSelect = document.getElementById("channelSelect");
    const platformSelect = document.getElementById("platformSelect");
    const templateSelect = document.getElementById("templateSelect");

    if (streamSelect) {
      streamSelect.innerHTML = "<option value=''>Select Stream</option>";
      const uniqueStreams = [...new Set(dropdownData.map(i => i.stream))];
      uniqueStreams.forEach(stream => {
        const o = document.createElement("option");
        o.value = stream;
        o.textContent = stream;
        streamSelect.appendChild(o);
      });

      streamSelect.addEventListener("change", () => {
        updateChannelDropdown(streamSelect.value);
        updatePlaylistName();
      });
    }

    if (channelSelect) {
      channelSelect.innerHTML = "<option value=''>Select Channel</option>";
      channelSelect.addEventListener("change", updatePlaylistName);
    }

    if (platformSelect) {
      platformSelect.innerHTML = "<option value=''>Select Platform</option>";
      const uniquePlatforms = [...new Set(dropdownData.map(i => i.platform).filter(Boolean))];
      uniquePlatforms.forEach(p => {
        const o = document.createElement("option");
        o.value = p;
        o.textContent = p;
        platformSelect.appendChild(o);
      });
      platformSelect.addEventListener("change", updatePlaylistName);
    }

    const playlistDateSelect = document.getElementById("playlistDate");
    if (playlistDateSelect) {
      playlistDateSelect.addEventListener("change", updatePlaylistName);
    }

    if (templateSelect) {
      templateSelect.innerHTML = "<option value=''>Select from saved Template</option>";
      const templates = ["Sports Template", "News Template", "Entertainment Template", "Custom Template"];
      templates.forEach(t => {
        const o = document.createElement("option");
        o.value = t;
        o.textContent = t;
        templateSelect.appendChild(o);
      });
    }

    const playlistNameInput = document.getElementById("playlistName");
    if (playlistNameInput) {
      playlistNameInput.value = "ChannelName_Day_Stream_Platform";
    }
  }

  function updateChannelDropdown(selectedStream) {
    const channelSelect = document.getElementById("channelSelect");
    if (!channelSelect) return;

    channelSelect.innerHTML = "<option value=''>Select Channel</option>";
    if (selectedStream) {
      const filtered = dropdownData.filter(i => i.stream === selectedStream);
      filtered.forEach(item => {
        const o = document.createElement("option");
        o.value = item.channel;
        o.textContent = item.channel;
        channelSelect.appendChild(o);
      });
    }

    const platformSelect = document.getElementById("platformSelect");
    if (platformSelect) platformSelect.value = "";
    updatePlaylistName();
  }

  function updatePlaylistName() {
    const playlistNameInput = document.getElementById("playlistName");
    const channelSelect = document.getElementById("channelSelect");
    const streamSelect = document.getElementById("streamSelect");
    const platformSelect = document.getElementById("platformSelect");
    const playlistDateSelect = document.getElementById("playlistDate");

    if (!playlistNameInput) return;

    const channel = channelSelect?.value || "";
    const stream = streamSelect?.value || "";
    const platform = platformSelect?.value || "";

    let dateDisplay = "Day";
    if (playlistDateSelect?.value) {
      const d = new Date(playlistDateSelect.value);
      dateDisplay = d.toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit" });
    }

    if (channel && stream && platform) {
      playlistNameInput.value = `${channel}_${dateDisplay}_${stream}_${platform}`;
    } else {
      playlistNameInput.value = "ChannelName_Day_Stream_Platform";
    }
  }

  function setDefaultDate() {
    const playlistDateSelect = document.getElementById("playlistDate");
    if (playlistDateSelect) {
      const today = new Date().toISOString().split("T")[0];
      playlistDateSelect.value = today;
      updatePlaylistName();
    }
  }

  // -----------------------------
  // DASHBOARD EVENTS
  // -----------------------------
  function setupDashboardEventListeners() {
    const applyBtn = document.getElementById("applyBtn");
    const resetBtn = document.getElementById("resetBtn");
    const refreshBtn = document.getElementById("refreshBtn");
    const createBtn = document.getElementById("createPlaylistBtn");
    const wipBtn = document.getElementById("wipBtn");
    const sentBtn = document.getElementById("sentBtn");
    const mergeBtn = document.getElementById("mergeBtn");
    const deleteBtn = document.getElementById("deleteBtn");

    if (applyBtn) applyBtn.addEventListener("click", applyFilters);
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);
    if (refreshBtn) refreshBtn.addEventListener("click", refreshTable);
    if (createBtn) createBtn.addEventListener("click", () => (window.location.href = "create-playlist.html"));

    if (wipBtn) wipBtn.addEventListener("click", () => updatePlaylistStatus("Work In Progress"));
    if (sentBtn) sentBtn.addEventListener("click", () => updatePlaylistStatus("Sent to Playout"));
    if (mergeBtn) mergeBtn.addEventListener("click", () => {});
    if (deleteBtn) deleteBtn.addEventListener("click", deleteSelectedPlaylists);
  }

  // -----------------------------
  // CREATE PLAYLIST EVENTS
  // -----------------------------
  function setupCreatePlaylistEventListeners() {
    const saveTemplateBtn = document.getElementById("saveTemplate");
    const viewDashboardBtn = document.getElementById("viewDashboard");
    const saveBtn = document.getElementById("saveBtn");
    const saveExitBtn = document.getElementById("saveExitBtn");

    if (saveTemplateBtn) saveTemplateBtn.addEventListener("click", saveAsTemplate);
    if (viewDashboardBtn) viewDashboardBtn.addEventListener("click", () => (window.location.href = "index.html"));
    if (saveBtn) saveBtn.addEventListener("click", savePlaylist);
    if (saveExitBtn) saveExitBtn.addEventListener("click", saveAndExit);
  }

  // -----------------------------
  // Populate Table
  // -----------------------------
  function populatePlaylistTable(data = samplePlaylists) {
    const tableBody = document.querySelector("#playlistTable tbody");
    if (!tableBody) return;

    tableBody.innerHTML = "";

    if (!data || data.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="11" style="text-align:center;">No Playlist Found</td></tr>`;
      updateRecordCount(0);
      return;
    }

    data.forEach(pl => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><input type="checkbox" class="playlist-checkbox" data-id="${pl.id}" /></td>
        <td>${pl.tournament}</td>
        <td>${pl.name}</td>
        <td>${pl.id}</td>
        <td>${pl.identity}</td>
        <td>${pl.version}</td>
        <td>${formatDateForDisplay(pl.date)}</td>
        <td>${pl.startTime}</td>
        <td>${pl.matchNumber}</td>
        <td>${pl.matchDetails}</td>
        <td>${pl.stream}</td>`;
      tableBody.appendChild(tr);
    });

    updateRecordCount(data.length);
  }

  function formatDateForDisplay(dateString) {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN');
  }

  function updateRecordCount(count) {
    const recordCount = document.getElementById("recordCount");
    if (!recordCount) return;
    recordCount.textContent = count === 0 ? `Showing 0 of 0 Records` : `Showing 1 to ${count} of ${count} Records`;
  }

  // -----------------------------
  // Filter & Table Actions
  // -----------------------------
  function applyFilters() {
    const streamFilter = document.getElementById("streamSelect");
    const platformFilter = document.getElementById("platformSelect");
    const playlistIdFilter = document.getElementById("playlistIdSelect");
    const startDate = document.getElementById("startDate");
    const endDate = document.getElementById("endDate");

    const filters = {
      stream: streamFilter?.value || "",
      platform: platformFilter?.value || "",
      playlistId: playlistIdFilter?.value || "",
      startDate: startDate?.value || "",
      endDate: endDate?.value || ""
    };

    let filtered = samplePlaylists.slice();

    if (filters.stream) filtered = filtered.filter(p => p.stream === filters.stream);
    if (filters.platform) filtered = filtered.filter(p => p.platform === filters.platform || true);
    if (filters.playlistId) filtered = filtered.filter(p => p.id === filters.playlistId);
    if (filters.startDate) filtered = filtered.filter(p => isDateInRange(p.date, filters.startDate, null));
    if (filters.endDate) filtered = filtered.filter(p => isDateInRange(p.date, null, filters.endDate));

    populatePlaylistTable(filtered);
  }

  function isDateInRange(date, start, end) {
    const checkDate = new Date(date);
    const startDate = start ? new Date(start) : null;
    const endDate = end ? new Date(end) : null;
    
    return (!startDate || checkDate >= startDate) && 
           (!endDate || checkDate <= endDate);
  }

  function resetFilters() {
    const ids = ["startDate", "endDate", "streamSelect", "platformSelect", "playlistIdSelect"];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
    populatePlaylistTable();
  }

  function refreshTable() {
    populatePlaylistTable();
    showToast('Table refreshed successfully!');
  }

  function updatePlaylistStatus(status) {
    const selected = getSelectedPlaylists();
    if (selected.length === 0) {
      showToast('Please select playlists first', 'error');
      return;
    }
    
    samplePlaylists = samplePlaylists.map(pl => {
      if (selected.includes(pl.id)) pl.status = status;
      return pl;
    });
    populatePlaylistTable();
    showToast(`Status updated to "${status}" for ${selected.length} playlist(s)`);
  }

  function deleteSelectedPlaylists() {
    const selected = getSelectedPlaylists();
    if (selected.length === 0) {
      showToast('Please select playlists to delete', 'error');
      return;
    }
    
    if (confirm(`Are you sure you want to delete ${selected.length} playlist(s)?`)) {
      samplePlaylists = samplePlaylists.filter(pl => !selected.includes(pl.id));
      populatePlaylistTable();
      showToast(`Deleted ${selected.length} playlist(s) successfully`);
    }
  }

  function getSelectedPlaylists() {
    const nodes = document.querySelectorAll(".playlist-checkbox:checked");
    return Array.from(nodes).map(n => n.getAttribute("data-id"));
  }

  // -----------------------------
  // SEARCH FUNCTIONALITY
  // -----------------------------
  function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = samplePlaylists.filter(pl => 
          Object.values(pl).some(val => 
            String(val).toLowerCase().includes(term)
          )
        );
        populatePlaylistTable(filtered);
      });
    }
  }

  // -----------------------------
  // SAVE / TEMPLATE
  // -----------------------------
  function saveAsTemplate() {
    if (!validatePlaylistForm()) {
      showToast('Please fill all required fields', 'error');
      return;
    }
    const payload = sanitizePlaylistData(collectPlaylistFormData());
    const existing = JSON.parse(localStorage.getItem("playlist_templates") || "[]");
    existing.push(payload);
    localStorage.setItem("playlist_templates", JSON.stringify(existing));
    showToast('Template saved successfully!');
  }

  function savePlaylist() {
    if (!validatePlaylistForm()) {
      showToast('Please fill all required fields', 'error');
      return;
    }
    const payload = sanitizePlaylistData(collectPlaylistFormData());
    const existing = JSON.parse(localStorage.getItem("saved_playlists") || "[]");
    existing.push(payload);
    localStorage.setItem("saved_playlists", JSON.stringify(existing));
    showToast('Playlist saved successfully!');
  }

  function saveAndExit() {
    if (!validatePlaylistForm()) {
      showToast('Please fill all required fields', 'error');
      return;
    }
    savePlaylist();
    showToast('Playlist saved! Redirecting...');
    setTimeout(() => (window.location.href = "index.html"), 1000);
  }

  function collectPlaylistFormData() {
    const playlistDate = document.getElementById("playlistDate")?.value || "";
    const channel = document.getElementById("channelSelect")?.value || "";
    const stream = document.getElementById("streamSelect")?.value || "";
    const platform = document.getElementById("platformSelect")?.value || "";
    const startTime = document.getElementById("startTime")?.value || "";
    const name = document.getElementById("playlistName")?.value || "";
    const description = document.getElementById("playlistDesc")?.value || "";

    const layouts = [];
    const container = document.getElementById("playlistLayoutBody");
    if (container) {
      const rows = container.querySelectorAll("tr");
      rows.forEach(row => {
        const cells = row.querySelectorAll("td");
        if (cells.length === 11) {
          layouts.push({
            startTimeDisplay: cells[0].textContent || "",
            type: cells[1].textContent || "",
            houseId: cells[2].textContent || "",
            title: cells[3].textContent || "",
            category: cells[4].textContent || "",
            duration: cells[5].textContent || "",
            som: cells[6].textContent || "",
            eom: cells[7].textContent || "",
            spotType: cells[8].textContent || "",
            misc1: cells[9].textContent || "",
            misc2: cells[10].textContent || ""
          });
        }
      });
    }

    return { 
      id: `PL_${Date.now()}`, 
      playlistDate, 
      channel, 
      stream, 
      platform, 
      startTime, 
      name: name.substring(0, 100),
      description: description.substring(0, 200),
      layouts 
    };
  }

  function sanitizePlaylistData(data) {
    return {
      ...data,
      date: data.playlistDate || new Date().toISOString().split('T')[0],
      layouts: Array.isArray(data.layouts) ? data.layouts : []
    };
  }

  function validatePlaylistForm() {
    const required = [
      { id: "playlistDate" },
      { id: "channelSelect" },
      { id: "streamSelect" },
      { id: "platformSelect" },
      { id: "startTime" }
    ];
    for (const f of required) {
      const el = document.getElementById(f.id);
      if (!el || !el.value) {
        if (el) {
          el.focus();
          el.style.borderColor = '#ef4444';
        }
        return false;
      }
    }
    return true;
  }

  // -----------------------------
  // TOAST NOTIFICATIONS
  // -----------------------------
  function showToast(message, type = 'success') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast');
    existingToasts.forEach(toast => toast.remove());

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed; top: 20px; right: 20px; 
      padding: 12px 20px; border-radius: 6px; z-index: 10000;
      background: ${type === 'error' ? '#ef4444' : '#22c55e'}; 
      color: white; font-weight: 500; box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Add CSS animations for toast
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  // -----------------------------
  // AUTO CREATE PLAYLIST MODAL
  // -----------------------------
  function createAutoPlaylistModal() {
    // Remove existing modal if any
    const existingModal = document.getElementById('autoPlaylistModal');
    if (existingModal) {
      existingModal.remove();
    }

    // Create modal overlay
    const modal = document.createElement('div');
    modal.id = 'autoPlaylistModal';
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.7);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10000;
    `;

    // Modal content
    modal.innerHTML = `
      <div style="background: white; border-radius: 10px; width: 95%; max-width: 1400px; max-height: 90vh; overflow: auto; padding: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.3);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 2px solid #e2e8f0; padding-bottom: 15px;">
          <h2 style="margin: 0; color: #f59e0b;">Auto Create Playlist</h2>
          <button id="closeAutoPlaylistModal" class="btn" style="background: #ef4444; color: white; padding: 8px 15px;">Close</button>
        </div>

        <!-- Filters Section -->
        <div style="margin-bottom: 20px; padding: 15px; background: #f8fafc; border-radius: 8px;">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 15px;">
            <div>
              <label style="display: block; margin-bottom: 5px; font-weight: 500;">Date Range</label>
              <input type="date" id="autoDateFrom" style="width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px;">
            </div>
            <div>
              <label style="display: block; margin-bottom: 5px; font-weight: 500;">To</label>
              <input type="date" id="autoDateTo" style="width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px;">
            </div>
            <div>
              <label style="display: block; margin-bottom: 5px; font-weight: 500;">Advertiser</label>
              <select id="autoAdvertiser" style="width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px;">
                <option value="">All Advertisers</option>
                <option value="Coca Cola">Coca Cola</option>
                <option value="Nike">Nike</option>
                <option value="Apple">Apple</option>
              </select>
            </div>
            <div>
              <label style="display: block; margin-bottom: 5px; font-weight: 500;">Stream</label>
              <select id="autoStream" style="width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px;">
                <option value="">All Streams</option>
                <option value="Hindi">Hindi</option>
                <option value="Bangali">Bangali</option>
                <option value="Marathi">Marathi</option>
              </select>
            </div>
          </div>
          <div style="display: flex; gap: 10px;">
            <button id="applyAutoFilters" class="btn" style="background: #22c55e; color: white; padding: 8px 20px;">Apply Filters</button>
            <button id="resetAutoFilters" class="btn" style="background: #6b7280; color: white; padding: 8px 20px;">Reset</button>
            <button id="generateAutoPlaylist" class="btn" style="background: #f59e0b; color: white; padding: 8px 20px; margin-left: auto;">Generate Playlist</button>
          </div>
        </div>

        <!-- Table Section -->
        <div style="overflow-x: auto;">
          <table border="1" style="width: 100%; border-collapse: collapse; font-size: 12px; background: white;">
            <thead style="background: #a9e8c9; position: sticky; top: 0;">
              <tr>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Advertiser <span style="float: right;">↑↓</span>
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Brand <span style="float: right;">↑↓</span>
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Title <span style="float: right;">↑↓</span>
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Creative Id <span style="float: right;">↑↓</span>
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Duration <span style="float: right;">↑↓</span>
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Time Band IN <span style="float: right;">↑↓</span>
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Time Band OUT <span style="float: right;">↑↓</span>
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Spot Type <span style="float: right;">↑↓</span>
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; white-space: nowrap;">
                  Placement ID
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Occurrence ID <span style="float: right;">↑↓</span>
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; white-space: nowrap;">
                  Stream
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Deal ID <span style="float: right;">↑↓</span>
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Updated By <span style="float: right;">↑↓</span>
                </th>
                <th style="padding: 12px 8px; border: 1px solid #cbd5e1; cursor: pointer; white-space: nowrap;">
                  Updated At <span style="float: right;">↑↓</span>
                </th>
              </tr>
            </thead>
            <tbody id="autoPlaylistTableBody">
              <!-- Data will be populated here -->
              <tr>
                <td colspan="14" style="text-align: center; padding: 20px; color: #6b7280;">
                  No data available. Apply filters to see results.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Selection Summary -->
        <div style="margin-top: 15px; padding: 12px; background: #f1f5f9; border-radius: 6px; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong>Selected: </strong>
            <span id="selectedCount">0</span> items | 
            <strong>Total Duration: </strong>
            <span id="totalDuration">00:00:00</span>
          </div>
          <div>
            <button id="confirmSelection" class="btn" style="background: #22c55e; color: white; padding: 8px 20px;">Confirm Selection</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    populateAutoPlaylistTable(autoPlaylistData);
    setupAutoPlaylistModalEvents();
  }

  function setupAutoPlaylistModalEvents() {
    const modal = document.getElementById('autoPlaylistModal');
    const closeBtn = document.getElementById('closeAutoPlaylistModal');
    const applyFiltersBtn = document.getElementById('applyAutoFilters');
    const resetFiltersBtn = document.getElementById('resetAutoFilters');
    const generateBtn = document.getElementById('generateAutoPlaylist');
    const confirmBtn = document.getElementById('confirmSelection');

    // Close modal
    closeBtn.addEventListener('click', () => {
      modal.remove();
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });

    // Apply filters
    applyFiltersBtn.addEventListener('click', applyAutoFilters);

    // Reset filters
    resetFiltersBtn.addEventListener('click', resetAutoFilters);

    // Generate playlist
    generateBtn.addEventListener('click', generateAutoPlaylist);

    // Confirm selection
    confirmBtn.addEventListener('click', confirmAutoSelection);

    // Setup sortable headers
    setupSortableHeaders();
  }

  function applyAutoFilters() {
    const advertiser = document.getElementById('autoAdvertiser').value;
    const stream = document.getElementById('autoStream').value;
    
    let filteredData = autoPlaylistData;

    if (advertiser) {
      filteredData = filteredData.filter(item => item.advertiser === advertiser);
    }

    if (stream) {
      filteredData = filteredData.filter(item => item.stream === stream);
    }

    populateAutoPlaylistTable(filteredData);
    showToast(`Found ${filteredData.length} items matching filters`);
  }

  function resetAutoFilters() {
    document.getElementById('autoAdvertiser').value = '';
    document.getElementById('autoStream').value = '';
    document.getElementById('autoDateFrom').value = '';
    document.getElementById('autoDateTo').value = '';
    
    populateAutoPlaylistTable(autoPlaylistData);
    showToast('Filters reset');
  }

  function populateAutoPlaylistTable(data = autoPlaylistData) {
    const tbody = document.getElementById('autoPlaylistTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (data.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="14" style="text-align: center; padding: 20px; color: #6b7280;">
            No data found matching your filters.
          </td>
        </tr>
      `;
      return;
    }

    data.forEach((item, index) => {
      const tr = document.createElement('tr');
      tr.style.cursor = 'pointer';
      tr.addEventListener('click', () => toggleRowSelection(tr, item));
      
      tr.innerHTML = `
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.advertiser}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.brand}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.title}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.creativeId}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.duration}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.timeBandIn}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.timeBandOut}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.spotType}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.placementId}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.occurrenceId}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.stream}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.dealId}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.updatedBy}</td>
        <td style="padding: 10px 8px; border: 1px solid #cbd5e1;">${item.updatedAt}</td>
      `;
      
      tbody.appendChild(tr);
    });

    updateSelectionSummary();
  }

  function toggleRowSelection(row, item) {
    row.classList.toggle('selected');
    if (row.classList.contains('selected')) {
      row.style.background = '#e0f2fe';
    } else {
      row.style.background = '';
    }
    updateSelectionSummary();
  }

  function updateSelectionSummary() {
    const selectedRows = document.querySelectorAll('#autoPlaylistTableBody tr.selected');
    const selectedCount = document.getElementById('selectedCount');
    const totalDuration = document.getElementById('totalDuration');
    
    if (selectedCount) {
      selectedCount.textContent = selectedRows.length;
    }
    
    // Calculate total duration
    if (totalDuration && selectedRows.length > 0) {
      const totalSeconds = Array.from(selectedRows).reduce((total, row) => {
        const durationCell = row.cells[4];
        const duration = durationCell.textContent;
        const [minutes, seconds] = duration.split(':').map(Number);
        return total + (minutes * 60) + seconds;
      }, 0);
      
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      
      totalDuration.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    } else if (totalDuration) {
      totalDuration.textContent = '00:00:00';
    }
  }

  function setupSortableHeaders() {
    const headers = document.querySelectorAll('#autoPlaylistModal th[style*="cursor: pointer"]');
    headers.forEach(header => {
      header.addEventListener('click', () => {
        const columnName = header.textContent.trim().replace(' ↑↓', '');
        showToast(`Sorting by ${columnName}`);
      });
    });
  }

  function generateAutoPlaylist() {
    const selectedRows = document.querySelectorAll('#autoPlaylistTableBody tr.selected');
    if (selectedRows.length === 0) {
      showToast('Please select items to generate playlist', 'error');
      return;
    }
    
    showToast(`Generating playlist with ${selectedRows.length} items...`);
  }

  function confirmAutoSelection() {
    const selectedRows = document.querySelectorAll('#autoPlaylistTableBody tr.selected');
    if (selectedRows.length === 0) {
      showToast('Please select items first', 'error');
      return;
    }
    
    showToast(`Confirmed ${selectedRows.length} items for playlist creation`);
    const modal = document.getElementById('autoPlaylistModal');
    if (modal) {
      modal.remove();
    }
  }

  // -----------------------------
  // ACCORDION + LAYOUT TABLE WITH FILTER
  // -----------------------------
  function setupAccordionAndLayouts() {
    const section = document.querySelector(".section.collapsed");
    if (!section) return;

    const header = section.querySelector(".section-header span");
    if (!header) return;

    // Create layout container for table + buttons
    let layoutsContainer = document.getElementById("layoutsContainer");
    if (!layoutsContainer) {
      layoutsContainer = document.createElement("div");
      layoutsContainer.id = "layoutsContainer";
      layoutsContainer.style.display = "none";
      layoutsContainer.style.marginTop = "10px";
      section.appendChild(layoutsContainer);
    }

    // Table HTML with filter row and proper structure
    const tableHTML = `
      <div class="layout-filter">
        <label><strong>Filter Playlist</strong></label>
        <select id="playlistFilter" style="margin-left: 10px; padding: 4px 8px; border-radius: 4px; border: 1px solid #ccc;">
          <option value="ALL">ALL</option>
          <option value="FCT">FCT</option>
          <option value="SPT">SPT</option>
        </select>
        
        <!-- CSV Upload Button -->
        <button class="btn btn-blue" id="uploadCsvBtn" style="margin-left: 15px; padding: 4px 12px;">
          📁 Upload CSV
        </button>
        <input type="file" id="csvFileInput" accept=".csv" style="display: none;">
      </div>
      <table id="playlistLayoutTable" border="1" style="width:100%; border-collapse: collapse; text-align:center; font-size:13px; margin-top: 10px;">
        <thead style="background-color: #a9e8c9;">
          <tr>
            <th>Start Time Display</th>
            <th>Type</th>
            <th>House ID</th>
            <th>Title</th>
            <th>Category</th>
            <th>Duration</th>
            <th>SOM</th>
            <th>EOM</th>
            <th>Spot Type</th>
            <th>Misc 1</th>
            <th>Misc 2</th>
          </tr>
        </thead>
        <tbody id="playlistLayoutBody">
          ${Array.from({ length: 10 })
            .map(
              () =>
                "<tr>" +
                Array.from({ length: 11 })
                  .map(() => `<td contenteditable='true'></td>`)
                  .join("") +
                "</tr>"
            )
            .join("")}
        </tbody>
      </table>
      <div id="layoutButtons" style="margin-top:15px; text-align:center; display: flex; gap: 10px; justify-content: center;">
        <button id="addBreakBtn" class="btn btn-purple">Add Break</button>
        <button id="addSegmentBtn" class="btn btn-blue">Add Segment</button>
        <button id="addFeatureBreakBtn" class="btn btn-green">Add Feature Break</button>
      </div>
      <div class="layout-footer" style="margin-top: 15px; text-align: right; border-top: 1px solid #ddd; padding-top: 10px;">
        <button class="btn btn-yellow" id="autoPlaylistBtn">⚙️ Create Auto Playlist</button>
        <button class="btn btn-gray" id="refreshCreativesBtn">🔄 Refresh Creatives</button>
        <button class="btn btn-red" id="saveLayoutBtn">💾 Save Layout</button>
      </div>
    `;

    layoutsContainer.innerHTML = tableHTML;

    // Setup filter functionality
    const playlistFilter = document.getElementById("playlistFilter");
    if (playlistFilter) {
      playlistFilter.addEventListener("change", function() {
        showToast(`Filter applied: ${this.value}`);
        // Add your filter logic here
      });
    }

    // Setup CSV upload functionality
    const uploadCsvBtn = document.getElementById("uploadCsvBtn");
    const csvFileInput = document.getElementById("csvFileInput");
    
    if (uploadCsvBtn && csvFileInput) {
      uploadCsvBtn.addEventListener("click", () => {
        csvFileInput.click();
      });

      csvFileInput.addEventListener("change", handleCsvUpload);
    }

    // Setup layout footer buttons
    const autoPlaylistBtn = document.getElementById("autoPlaylistBtn");
    const refreshCreativesBtn = document.getElementById("refreshCreativesBtn");
    const saveLayoutBtn = document.getElementById("saveLayoutBtn");

    if (autoPlaylistBtn) autoPlaylistBtn.addEventListener("click", createAutoPlaylistModal);
    if (refreshCreativesBtn) refreshCreativesBtn.addEventListener("click", () => {
      showToast("Refreshing creatives...");
    });
    if (saveLayoutBtn) saveLayoutBtn.addEventListener("click", () => {
      showToast("Layout saved successfully!");
    });

    // Accordion toggle — show/hide
    header.addEventListener("click", () => {
      const visible = layoutsContainer.style.display === "block";
      layoutsContainer.style.display = visible ? "none" : "block";
      header.textContent = visible
        ? "+ Playlist Layout & Compose"
        : "- Playlist Layout & Compose";
    });

    // Add row buttons with pre-filled data
    const addBreakBtn = document.getElementById("addBreakBtn");
    const addSegmentBtn = document.getElementById("addSegmentBtn");
    const addFeatureBreakBtn = document.getElementById("addFeatureBreakBtn");

    if (addBreakBtn) addBreakBtn.addEventListener("click", () => addLayoutRow('break'));
    if (addSegmentBtn) addSegmentBtn.addEventListener("click", () => addLayoutRow('segment'));
    if (addFeatureBreakBtn) addFeatureBreakBtn.addEventListener("click", () => addLayoutRow('feature'));
  // -----------------------------
// CSV UPLOAD FUNCTIONALITY
// -----------------------------
function handleCsvUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const fileName = file.name.toLowerCase();
  if (!fileName.endsWith('.csv')) {
    showToast('Please upload a CSV file', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const csvData = e.target.result;
      processCsvData(csvData);
    } catch (error) {
      showToast('Error reading CSV file', 'error');
      console.error('CSV Read Error:', error);
    }
  };
  reader.onerror = function() {
    showToast('Error reading file', 'error');
  };
  reader.readAsText(file);
}

function processCsvData(csvData) {
  try {
    const rows = csvData.split('\n').filter(row => row.trim() !== '');
    
    if (rows.length < 2) {
      showToast('CSV file is empty or has no data', 'error');
      return;
    }

    const headers = rows[0].split(',').map(header => header.trim());
    
    // Check if this is for the main form or layout table
    if (headers.includes('playlistDate') || headers.includes('channel')) {
      fillMainFormFromCsv(rows, headers);
    } else if (headers.includes('Start Time Display') || headers.includes('Type')) {
      fillLayoutTableFromCsv(rows, headers);
    } else {
      showToast('CSV format not recognized. Please check column headers.', 'error');
    }
    
    // Reset file input
    document.getElementById('csvFileInput').value = '';
    
  } catch (error) {
    showToast('Error processing CSV file', 'error');
    console.error('CSV Process Error:', error);
  }
}

function fillMainFormFromCsv(rows, headers) {
  const dataRow = rows[1].split(',').map(cell => cell.trim());
  
  const formData = {};
  headers.forEach((header, index) => {
    formData[header] = dataRow[index] || '';
  });

  // Fill main form fields
  if (formData.playlistDate) {
    const dateInput = document.getElementById('playlistDate');
    if (dateInput) dateInput.value = formData.playlistDate;
  }
  
  if (formData.channel) {
    const channelSelect = document.getElementById('channelSelect');
    if (channelSelect) {
      channelSelect.value = formData.channel;
      channelSelect.dispatchEvent(new Event('change'));
    }
  }
  
  if (formData.stream) {
    const streamSelect = document.getElementById('streamSelect');
    if (streamSelect) {
      streamSelect.value = formData.stream;
      streamSelect.dispatchEvent(new Event('change'));
    }
  }
  
  if (formData.platform) {
    const platformSelect = document.getElementById('platformSelect');
    if (platformSelect) platformSelect.value = formData.platform;
  }
  
  if (formData.startTime) {
    const startTimeInput = document.getElementById('startTime');
    if (startTimeInput) startTimeInput.value = formData.startTime;
  }
  
  if (formData.description) {
    const descInput = document.getElementById('playlistDesc');
    if (descInput) descInput.value = formData.description;
  }

  showToast('Main form filled from CSV successfully!');
}

function fillLayoutTableFromCsv(rows, headers) {
  const tbody = document.getElementById('playlistLayoutBody');
  if (!tbody) {
    showToast('Layout table not found', 'error');
    return;
  }

  // Clear existing rows
  tbody.innerHTML = '';

  // Add rows from CSV (skip header row)
  for (let i = 1; i < rows.length; i++) {
    const dataRow = rows[i].split(',').map(cell => cell.trim());
    
    const tr = document.createElement('tr');
    
    // Map CSV columns to table cells
    const cellData = [
      getCsvValue(headers, dataRow, 'Start Time Display'),
      getCsvValue(headers, dataRow, 'Type'),
      getCsvValue(headers, dataRow, 'House ID'),
      getCsvValue(headers, dataRow, 'Title'),
      getCsvValue(headers, dataRow, 'Category'),
      getCsvValue(headers, dataRow, 'Duration'),
      getCsvValue(headers, dataRow, 'SOM'),
      getCsvValue(headers, dataRow, 'EOM'),
      getCsvValue(headers, dataRow, 'Spot Type'),
      getCsvValue(headers, dataRow, 'Misc 1'),
      getCsvValue(headers, dataRow, 'Misc 2')
    ];

    tr.innerHTML = cellData.map(val => 
      `<td contenteditable='true'>${val}</td>`
    ).join('');

    tbody.appendChild(tr);
  }

  showToast(`Layout table filled with ${rows.length - 1} items from CSV!`);
}

function getCsvValue(headers, dataRow, columnName) {
  const index = headers.findIndex(header => 
    header.toLowerCase() === columnName.toLowerCase()
  );
  return index !== -1 ? (dataRow[index] || '') : '';
}
  
  }
  // Add new editable row dynamically with pre-filled data
  function addLayoutRow(type = '') {
    const tbody = document.getElementById("playlistLayoutBody");
    if (!tbody) return;

    const tr = document.createElement("tr");
    
    // Pre-fill based on type
    const defaultValues = {
      'break': ['06:00:00', 'Break', 'BRK001', 'Commercial Break', 'Commercial', '00:30', '00:00:00', '00:00:30', 'Commercial', 'Prime', 'High'],
      'segment': ['06:30:00', 'Segment', 'SEG001', 'Content Segment', 'Content', '02:00', '00:00:00', '00:02:00', 'Content', 'Main', 'Medium'],
      'feature': ['08:30:00', 'Feature', 'FTR001', 'Feature Break', 'Promo', '01:00', '00:00:00', '00:01:00', 'Promo', 'Special', 'Low']
    };

    const values = defaultValues[type] || Array(11).fill('');
    
    tr.innerHTML = values.map(val => 
      `<td contenteditable='true'>${val}</td>`
    ).join("");
    
    tbody.appendChild(tr);
    showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} added to layout`);
  }
});