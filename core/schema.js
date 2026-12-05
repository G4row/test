/* WSK Toolbox — data schema (single source of truth).
   Used by the app (core/store.js) and by tools/build_template.py, which builds
   templates/WSK_master.xlsx from it. Everything after "window.WSK_SCHEMA = "
   must stay valid JSON (double quotes, no trailing commas, no comments).

   Column = [name, type, required (0/1), references "Table.Column", description, [aliases]]
   Types: text, int, number, date (YYYY-MM-DD), time (HH:MM), datetime (YYYY-MM-DD HH:MM), yesno
   audit: true adds CreatedBy (UserID) and CreatedAt to the table.
   prefix: used for new IDs made in the app: PREFIX-DEVICE-0001
   keyFrom: build a missing ID from other columns (OrderID + Line -> 50319-1)
   Rows imported without an ID get one automatically (keyFrom first, then prefix). */
window.WSK_SCHEMA = {
  "version": 1,
  "instructions": [
    "WSK Toolbox - master workbook",
    "Loaded once at sign-in. Every module reads and writes these sheets through one data layer (core/store.js).",
    "One sheet = one table. The first column is the ID. Sheets link to each other only through ID columns (see _Schema, column References).",
    "Sheets are recognised by NAME. Unknown sheets and unknown columns are kept and saved back unchanged.",
    "New rows made in the app get an ID like TSK-K7Q2-0001 (prefix - device - number), so data from the phone and the laptop can be merged without clashes.",
    "Data stays on the device. Save the Excel regularly: it is the backup.",
    "Locations: RACK-POSITION-HIGH+LOCATION. HIGH digit = picking (D14-001-11), HIGH letter = bulk (D14-001-A1). Barcode = the same without dashes (D1400111, D14001A1).",
    "Layout sheet: draw the floor plan in the cells. Rack ID (D14) = rack, . = aisle, # = wall, DOCK, OFFICE, empty = floor.",
    "Header comments explain each column. Demo data: replace it with your own. Budget amounts are invented examples."
  ],
  "tables": [
    { "name": "Settings", "modules": ["core"], "key": "Key",
      "desc": "App settings: one row per setting.",
      "aliases": ["Postavke"],
      "cols": [
        ["Key", "text", 1, "", "Setting name"],
        ["Value", "text", 0, "", "Setting value"],
        ["Description", "text", 0, "", "What the setting does"]
      ] },
    { "name": "Users", "modules": ["core"], "key": "UserID", "prefix": "USR",
      "desc": "Everyone who signs in or appears in the data. A new name at sign-in is added here.",
      "aliases": ["Korisnici"],
      "cols": [
        ["UserID", "text", 1, "", "Unique user ID"],
        ["Name", "text", 1, "", "Name used at sign-in"],
        ["Role", "text", 0, "", "REACH / PICKER / ANALYST / ADMIN"],
        ["PickerNo", "text", 0, "", "Picker or employee number, if any"],
        ["Active", "yesno", 0, "", "YES / NO"],
        ["CreatedAt", "datetime", 0, "", "When the user was added"]
      ] },

    { "name": "LocationFormat", "modules": ["warehouse"], "key": "Segment",
      "desc": "How a location code is built, segment by segment.",
      "aliases": ["Format lokacija"],
      "cols": [
        ["Segment", "text", 1, "", "RACK / POSITION / HIGH / LOCATION"],
        ["Order", "int", 1, "", "Order in the code (1 = first)"],
        ["Mask", "text", 1, "", "9 = digit, A = letter, | = or, other characters are fixed (D99 = D + 2 digits)"],
        ["Values", "text", 0, "", "Allowed values or ranges, e.g. D09-D21, D51-D54"],
        ["Description", "text", 0, "", "Meaning of the segment"]
      ] },
    { "name": "Zones", "modules": ["warehouse"], "key": "ZoneID", "prefix": "ZON",
      "desc": "Areas such as picking and bulk, recognised by a rule on the location code.",
      "aliases": ["Zone"],
      "cols": [
        ["ZoneID", "text", 1, "", "Unique zone ID"],
        ["Name", "text", 1, "", "Zone name"],
        ["Rule", "text", 1, "", "SEGMENT:MASK, e.g. HIGH:9 = digit in HIGH, HIGH:A = letter in HIGH"],
        ["Description", "text", 0, "", "What happens in the zone"]
      ] },
    { "name": "Racks", "modules": ["warehouse"], "key": "RackID",
      "desc": "One row per rack (sector). Ranges describe which locations exist.",
      "aliases": ["Rackovi", "Stalaze", "Stalaže"],
      "cols": [
        ["RackID", "text", 1, "", "Rack / sector, e.g. D14"],
        ["Aisle", "text", 0, "", "Aisle name or number"],
        ["Side", "text", 0, "", "L / R"],
        ["PosFrom", "int", 0, "", "First position number"],
        ["PosTo", "int", 0, "", "Last position number"],
        ["PickHigh", "text", 0, "", "Picking levels, e.g. 1-4"],
        ["PickLoc", "text", 0, "", "Picking places per level, e.g. 1-2"],
        ["BulkHigh", "text", 0, "", "Bulk floors for the reach truck, e.g. A-D"],
        ["BulkLoc", "text", 0, "", "Bulk places per floor, e.g. 1-2"],
        ["ClientID", "text", 0, "Clients.ClientID", "Client that uses the rack"],
        ["Note", "text", 0, "", "Free text"]
      ] },
    { "name": "Locations", "modules": ["warehouse"], "key": "LocationID",
      "desc": "Every location. Can be generated from Racks + LocationFormat.",
      "aliases": ["Lokacije"],
      "cols": [
        ["LocationID", "text", 1, "", "Location code, e.g. D14-001-11", ["Location", "Lokacija"]],
        ["Barcode", "text", 0, "", "Code in the barcode, e.g. D1400111"],
        ["RackID", "text", 1, "Racks.RackID", "Rack / sector"],
        ["Position", "text", 0, "", "POSITION segment"],
        ["High", "text", 0, "", "HIGH segment: digit = level (picking), letter = floor (bulk)"],
        ["Location", "text", 0, "", "LOCATION segment"],
        ["ZoneID", "text", 0, "Zones.ZoneID", "Zone"],
        ["Status", "text", 0, "", "FREE / USED / BLOCKED"],
        ["Note", "text", 0, "", "Free text"]
      ] },
    { "name": "Layout", "modules": ["warehouse"], "grid": true,
      "desc": "Floor plan drawn in cells (optional). Without it the layout is drawn from Racks.",
      "aliases": ["Tlocrt"], "cols": [] },
    { "name": "Clients", "modules": ["warehouse"], "key": "ClientID", "prefix": "CLI",
      "desc": "Clients whose goods are in the warehouse.",
      "aliases": ["Klijenti"],
      "cols": [
        ["ClientID", "text", 1, "", "Unique client ID", ["Client ID"]],
        ["Name", "text", 1, "", "Client name"],
        ["Note", "text", 0, "", "Free text"]
      ] },
    { "name": "MasterData", "modules": ["warehouse"], "key": "ProductCode",
      "desc": "Products.",
      "aliases": ["Master data", "Products", "Proizvodi", "Artikli"],
      "cols": [
        ["ProductCode", "text", 1, "", "Unique product code"],
        ["Description", "text", 1, "", "Product name"],
        ["ClientID", "text", 0, "Clients.ClientID", "Owner", ["Client ID"]],
        ["PcsBox", "int", 0, "", "Pieces per box", ["Pcs/box"]],
        ["BoxesPallet", "int", 0, "", "Boxes per pallet", ["Boxes/pallet"]],
        ["WeightKg", "number", 0, "", "Weight per piece in kg", ["Weight kg/pc"]],
        ["PalletType", "text", 0, "", "EU / BLOCK"],
        ["PickLocationID", "text", 0, "Locations.LocationID", "Fixed picking location"]
      ] },
    { "name": "Stock", "modules": ["warehouse"], "key": "PalletID", "prefix": "PAL",
      "desc": "What is on each location.",
      "aliases": ["Zalihe", "Inventory", "Inventar", "Voorraad"],
      "cols": [
        ["PalletID", "text", 1, "", "Pallet ID"],
        ["LocationID", "text", 1, "Locations.LocationID", "Where the pallet is", ["Location", "Lokacija"]],
        ["ProductCode", "text", 1, "MasterData.ProductCode", "Product"],
        ["Quantity", "int", 0, "", "Pieces"],
        ["Status", "text", 0, "", "empty / RESERVED / BLOCKED"],
        ["Received", "date", 0, "", "Received date (FIFO)"],
        ["ReservedFor", "text", 0, "Orders.OrderID", "Order the pallet is reserved for"]
      ] },
    { "name": "Inbound", "modules": ["warehouse"], "key": "InboundID", "prefix": "IN",
      "desc": "Announced deliveries.",
      "aliases": ["Ulaz"],
      "cols": [
        ["InboundID", "text", 1, "", "Unique line ID"],
        ["PO", "text", 0, "", "Purchase order", ["Purchase order"]],
        ["ClientID", "text", 0, "Clients.ClientID", "Client", ["Client ID"]],
        ["Date", "date", 0, "", "Delivery date"],
        ["ETA", "time", 0, "", "Expected arrival"],
        ["Dock", "text", 0, "", "Dock"],
        ["ProductCode", "text", 0, "MasterData.ProductCode", "Product"],
        ["Quantity", "int", 0, "", "Pieces", ["Quantity (pcs)"]],
        ["Note", "text", 0, "", "Free text"]
      ] },
    { "name": "Orders", "modules": ["warehouse"], "key": "OrderLineID", "keyFrom": ["OrderID", "Line"],
      "desc": "Order lines to pick.",
      "aliases": ["Narudzbe", "Narudžbe"],
      "cols": [
        ["OrderLineID", "text", 1, "", "Order + line, e.g. 50319-1"],
        ["OrderID", "text", 1, "", "Order number", ["Order"]],
        ["Line", "int", 0, "", "Line number"],
        ["ClientID", "text", 0, "Clients.ClientID", "Client", ["Client ID"]],
        ["Date", "date", 0, "", "Order date"],
        ["Priority", "text", 0, "", "Normal / Urgent"],
        ["ProductCode", "text", 1, "MasterData.ProductCode", "Product"],
        ["Quantity", "int", 0, "", "Pieces", ["Quantity (pcs)"]],
        ["Carrier", "text", 0, "", "Carrier"]
      ] },
    { "name": "Outbound", "modules": ["warehouse"], "key": "LoadID", "prefix": "LD",
      "desc": "Loading: trucks, docks and the orders on them.",
      "aliases": ["Izlaz"],
      "cols": [
        ["LoadID", "text", 1, "", "Unique load line ID"],
        ["Carrier", "text", 0, "", "Carrier"],
        ["Truck", "text", 0, "", "Truck"],
        ["Date", "date", 0, "", "Loading date"],
        ["Loading", "time", 0, "", "Loading time"],
        ["Dock", "text", 0, "", "Dock"],
        ["OrderID", "text", 0, "Orders.OrderID", "Order on the truck", ["Order"]],
        ["ClientID", "text", 0, "Clients.ClientID", "Client", ["Client ID"]],
        ["Pallets", "int", 0, "", "Number of pallets"]
      ] },

    { "name": "Tasks", "modules": ["training", "comms"], "key": "TaskID", "prefix": "TSK", "audit": true,
      "desc": "Every task: Sector check, Communication and imported logs land in the same table, so every KPI sees all of them.",
      "aliases": ["Zadaci"],
      "cols": [
        ["TaskID", "text", 1, "", "Unique task ID"],
        ["ShiftDay", "date", 0, "", "Shift day (a shift that starts at 16:00 keeps its date after midnight)"],
        ["Week", "text", 0, "", "Week, e.g. 2026-W49 (or the sheet name of an old weekly log)"],
        ["Day", "text", 0, "", "Weekday, e.g. Friday"],
        ["Origin", "text", 0, "", "SECTOR (Sector check) / COMMS (Communication) / LOG (imported log)"],
        ["RackID", "text", 0, "Racks.RackID", "Rack / sector, e.g. D14"],
        ["LocationID", "text", 0, "Locations.LocationID", "Location (empty when only the sector is known)"],
        ["Type", "text", 0, "", "REPL / MOVE / CHECK"],
        ["Source", "text", 0, "", "System / Picker (who asked for it)"],
        ["PickerNo", "text", 0, "", "Picker name or number"],
        ["RequestedBy", "text", 0, "Users.UserID", "User who posted the task (Communication)"],
        ["UserID", "text", 0, "Users.UserID", "Who did the task"],
        ["Status", "text", 0, "", "WAITING / PROGRESS / DONE / PARTIAL / NOTDONE / FULL (FULL = location was already full)"],
        ["Qty", "int", 0, "", "Pieces the picker needs"],
        ["Posted", "datetime", 0, "", "When the task was posted"],
        ["Start", "datetime", 0, "", "Work started (accepted / sector tapped)"],
        ["End", "datetime", 0, "", "Work finished"],
        ["Resets", "int", 0, "", "How often the task went back to waiting"],
        ["Note", "text", 0, "", "Free text"]
      ] },
    { "name": "TaskLog", "modules": ["comms"], "key": "LogID", "prefix": "LOG",
      "desc": "Every step of every task: posted, accepted, reset, finished.",
      "aliases": ["Povijest zadataka"],
      "cols": [
        ["LogID", "text", 1, "", "Unique log ID"],
        ["TaskID", "text", 1, "Tasks.TaskID", "Task"],
        ["Event", "text", 1, "", "POST / ACCEPT / RESET / DONE / PARTIAL / NOTDONE / FULL / UNDO"],
        ["UserID", "text", 0, "Users.UserID", "Who did it"],
        ["At", "datetime", 1, "", "When"],
        ["Note", "text", 0, "", "Free text"]
      ] },
    { "name": "Notes", "modules": ["comms"], "key": "NoteID", "prefix": "NOT", "audit": true,
      "desc": "Messages about a location or a task.",
      "aliases": ["Biljeske", "Bilješke", "Poruke"],
      "cols": [
        ["NoteID", "text", 1, "", "Unique note ID"],
        ["LocationID", "text", 0, "Locations.LocationID", "Location"],
        ["TaskID", "text", 0, "Tasks.TaskID", "Task"],
        ["UserID", "text", 0, "Users.UserID", "Author"],
        ["Text", "text", 1, "", "Message"]
      ] },
    { "name": "KPI", "modules": ["training"], "key": "KPIID", "prefix": "KPI",
      "desc": "KPI definitions: what is counted, from which table, and the target.",
      "cols": [
        ["KPIID", "text", 1, "", "Unique KPI ID"],
        ["Name", "text", 1, "", "KPI name"],
        ["Table", "text", 0, "", "Source table, e.g. Tasks"],
        ["Measure", "text", 0, "", "COUNT / AVG_MIN / SUM / COST"],
        ["Filter", "text", 0, "", "e.g. Status=DONE,PARTIAL,NOTDONE,FULL"],
        ["Target", "number", 0, "", "Target value"],
        ["Per", "text", 0, "", "SHIFT / HOUR / DAY / WEEK / TASK"],
        ["Unit", "text", 0, "", "Unit shown next to the value"],
        ["Note", "text", 0, "", "Free text"]
      ] },
    { "name": "Shifts", "modules": ["training"], "key": "ShiftID", "prefix": "SHF",
      "desc": "Shift times and breaks.",
      "aliases": ["Smjene"],
      "cols": [
        ["ShiftID", "text", 1, "", "Unique shift ID"],
        ["Name", "text", 1, "", "Shift name"],
        ["Start", "time", 0, "", "Start time"],
        ["WorkHours", "number", 0, "", "Working hours without breaks"],
        ["Breaks", "text", 0, "", "Breaks in minutes, e.g. 15-30-15"],
        ["DayResetAt", "time", 0, "", "When a new shift day starts"],
        ["Note", "text", 0, "", "Free text"]
      ] },

    { "name": "Places", "modules": ["places"], "key": "PlaceID", "prefix": "PLC", "audit": true,
      "desc": "Warehouses, coffeeshops and stations for the map and routes.",
      "aliases": ["Mjesta"],
      "cols": [
        ["PlaceID", "text", 1, "", "Unique place ID"],
        ["Type", "text", 1, "", "WAREHOUSE / COFFEESHOP / STATION"],
        ["Name", "text", 1, "", "Name"],
        ["City", "text", 0, "", "City"],
        ["Address", "text", 0, "", "Address"],
        ["GooglePlaceID", "text", 0, "", "Google place ID (the only Google data kept)"],
        ["SmokingInside", "text", 0, "", "YES / NO / UNKNOWN (coffeeshops)"],
        ["Note", "text", 0, "", "Free text"]
      ] },
    { "name": "Reviews", "modules": ["places"], "key": "ReviewID", "prefix": "REV", "audit": true,
      "desc": "Own reviews of places.",
      "aliases": ["Recenzije"],
      "cols": [
        ["ReviewID", "text", 1, "", "Unique review ID"],
        ["PlaceID", "text", 1, "Places.PlaceID", "Place"],
        ["UserID", "text", 0, "Users.UserID", "Author"],
        ["Rating", "int", 0, "", "1-5"],
        ["Text", "text", 0, "", "Review"]
      ] },
    { "name": "Routes", "modules": ["places"], "key": "RouteID", "prefix": "RTE",
      "desc": "Saved routes between places, e.g. between warehouses.",
      "aliases": ["Rute"],
      "cols": [
        ["RouteID", "text", 1, "", "Unique route ID"],
        ["FromPlaceID", "text", 1, "Places.PlaceID", "Start"],
        ["ToPlaceID", "text", 1, "Places.PlaceID", "Destination"],
        ["Mode", "text", 0, "", "WALK / BIKE / TRANSIT / CAR"],
        ["Minutes", "int", 0, "", "Travel time"],
        ["Note", "text", 0, "", "Free text"]
      ] },

    { "name": "CostCenters", "modules": ["budget"], "key": "CostCenterID", "prefix": "CC",
      "desc": "What the warehouse spends money on.",
      "aliases": ["Mjesta troska", "Mjesta troška"],
      "cols": [
        ["CostCenterID", "text", 1, "", "Unique cost centre ID"],
        ["Name", "text", 1, "", "Name"],
        ["Kind", "text", 0, "", "FIXED / VARIABLE / LABOR"],
        ["MonthlyBudget", "number", 0, "", "Planned amount per month"],
        ["Note", "text", 0, "", "Free text"]
      ] },
    { "name": "Budget", "modules": ["budget"], "key": "EntryID", "prefix": "BUD", "audit": true,
      "desc": "Every cost entry. Fixed costs are marked Paid; unpaid ones carry over to the next month.",
      "aliases": ["Budzet", "Budžet", "Troskovi", "Troškovi"],
      "cols": [
        ["EntryID", "text", 1, "", "Unique entry ID"],
        ["Date", "date", 1, "", "Date"],
        ["CostCenterID", "text", 1, "CostCenters.CostCenterID", "Cost centre"],
        ["ProjectID", "text", 0, "Projects.ProjectID", "Project, if the money goes to one"],
        ["Description", "text", 0, "", "What it is"],
        ["Amount", "number", 1, "", "Amount (Settings: Currency)"],
        ["Paid", "yesno", 0, "", "YES / NO"],
        ["Note", "text", 0, "", "Free text"]
      ] },
    { "name": "Projects", "modules": ["budget"], "key": "ProjectID", "prefix": "PRJ",
      "desc": "Investments the warehouse saves money for.",
      "aliases": ["Projekti"],
      "cols": [
        ["ProjectID", "text", 1, "", "Unique project ID"],
        ["Name", "text", 1, "", "Name"],
        ["Budget", "number", 0, "", "Planned amount"],
        ["Status", "text", 0, "", "PLANNED / ACTIVE / DONE"],
        ["Note", "text", 0, "", "Free text"]
      ] }
  ]
};
