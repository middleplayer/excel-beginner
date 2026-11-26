window.COURSE = {
 "lang": "en",
 "ui": {
  "task": "Task",
  "solution": "SOLUTION",
  "solution_info": "Compare with your work on the left. Click a cell to see the formula in the formula bar.",
  "plus_hint": "▶ The solution is hidden. To see it, click the small [+] button above the column letters (over column H, to the right of this area).",
  "status": "Status:",
  "passed": "PASSED ✔",
  "not_yet": "NOT YET – keep trying",
  "checks_ok": "checks OK",
  "of": "of",
  "done": "done",
  "page_title": "Excel course – beginner",
  "lang_name": "English",
  "show_solution": "Show solution",
  "hide_solution": "Hide solution",
  "sort": "Data > Sort",
  "insert_chart": "Insert > Line chart",
  "undo": "Undo",
  "undo_hint": "Undo (Ctrl+Z)",
  "reset": "Reset task",
  "reset_confirm": "Start this task again? Your work on this task will be removed.",
  "cancel": "Cancel",
  "has_headers": "My data has headers",
  "sort_by": "Sort by",
  "order": "Order",
  "asc": "Smallest to Largest (A to Z)",
  "desc": "Largest to Smallest (Z to A)",
  "column": "Column",
  "chart_title": "Chart title:",
  "remove_chart": "Delete chart",
  "solution_chart": "Solution chart",
  "chart_select_first": "Select the data for the chart first (hold Ctrl to select two ranges).",
  "sort_pick_cell": "Click a cell inside the table you want to sort first.",
  "read_only": "This cell can't be changed here.",
  "copied": "Copied. Select the target cells and press Ctrl+V.",
  "fill_handle": "Fill handle: drag down or right, double-click to fill down",
  "help": "Tips: type in a cell and press Enter. Double-click or F2 edits a cell. Drag the small green square (fill handle) to fill. Ctrl+C / Ctrl+V copy, Ctrl+D fills down, Ctrl+Z undoes, F4 adds $ to a reference. Your work is saved in this browser.",
  "landing_intro": "Ten short tasks that teach the basics of spreadsheets. Everything runs in your browser – no Excel needed."
 },
 "fn": {
  "plToEn": {},
  "enToPl": {}
 },
 "tasks": [
  {
   "n": 1,
   "title": "Fill series",
   "description": "GOAL: create a numbered list from 1 to 20 in the yellow cells A8:A27 without typing every number.\n1) Type 1 in A8 and 2 in A9.  2) Select both cells (A8:A9).  3) Grab the small square in the bottom-right corner of the selection (the fill handle) and drag it down to A27. Excel continues the pattern 1, 2, 3 ... 20.\nTip: double-clicking the fill handle also fills down when the column next to it has data.",
   "firstRow": 7,
   "lastRow": 29,
   "cells": {
    "A7": {
     "v": "No.",
     "role": "header"
    },
    "I7": {
     "v": "No.",
     "role": "header"
    },
    "A8": {
     "v": null,
     "role": "input"
    },
    "I8": {
     "v": 1,
     "role": "sol-input"
    },
    "J8": {
     "v": "Type 1 and 2, select both,",
     "role": "note"
    },
    "A9": {
     "v": null,
     "role": "input"
    },
    "I9": {
     "v": 2,
     "role": "sol-input"
    },
    "J9": {
     "v": "then drag the fill handle down.",
     "role": "note"
    },
    "A10": {
     "v": null,
     "role": "input"
    },
    "I10": {
     "v": 3,
     "role": "sol-input"
    },
    "A11": {
     "v": null,
     "role": "input"
    },
    "I11": {
     "v": 4,
     "role": "sol-input"
    },
    "A12": {
     "v": null,
     "role": "input"
    },
    "I12": {
     "v": 5,
     "role": "sol-input"
    },
    "A13": {
     "v": null,
     "role": "input"
    },
    "I13": {
     "v": 6,
     "role": "sol-input"
    },
    "A14": {
     "v": null,
     "role": "input"
    },
    "I14": {
     "v": 7,
     "role": "sol-input"
    },
    "A15": {
     "v": null,
     "role": "input"
    },
    "I15": {
     "v": 8,
     "role": "sol-input"
    },
    "A16": {
     "v": null,
     "role": "input"
    },
    "I16": {
     "v": 9,
     "role": "sol-input"
    },
    "A17": {
     "v": null,
     "role": "input"
    },
    "I17": {
     "v": 10,
     "role": "sol-input"
    },
    "A18": {
     "v": null,
     "role": "input"
    },
    "I18": {
     "v": 11,
     "role": "sol-input"
    },
    "A19": {
     "v": null,
     "role": "input"
    },
    "I19": {
     "v": 12,
     "role": "sol-input"
    },
    "A20": {
     "v": null,
     "role": "input"
    },
    "I20": {
     "v": 13,
     "role": "sol-input"
    },
    "A21": {
     "v": null,
     "role": "input"
    },
    "I21": {
     "v": 14,
     "role": "sol-input"
    },
    "A22": {
     "v": null,
     "role": "input"
    },
    "I22": {
     "v": 15,
     "role": "sol-input"
    },
    "A23": {
     "v": null,
     "role": "input"
    },
    "I23": {
     "v": 16,
     "role": "sol-input"
    },
    "A24": {
     "v": null,
     "role": "input"
    },
    "I24": {
     "v": 17,
     "role": "sol-input"
    },
    "A25": {
     "v": null,
     "role": "input"
    },
    "I25": {
     "v": 18,
     "role": "sol-input"
    },
    "A26": {
     "v": null,
     "role": "input"
    },
    "I26": {
     "v": 19,
     "role": "sol-input"
    },
    "A27": {
     "v": null,
     "role": "input"
    },
    "I27": {
     "v": 20,
     "role": "sol-input"
    },
    "I30": {
     "v": "=IF(IF(ISNUMBER(A8),ABS(A8-I8)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A9),ABS(A9-I9)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A10),ABS(A10-I10)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A11),ABS(A11-I11)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A12),ABS(A12-I12)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A13),ABS(A13-I13)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A14),ABS(A14-I14)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A15),ABS(A15-I15)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A16),ABS(A16-I16)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A17),ABS(A17-I17)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A18),ABS(A18-I18)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A19),ABS(A19-I19)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A20),ABS(A20-I20)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A21),ABS(A21-I21)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A22),ABS(A22-I22)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A23),ABS(A23-I23)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A24),ABS(A24-I24)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A25),ABS(A25-I25)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A26),ABS(A26-I26)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(A27),ABS(A27-I27)<0.001,FALSE),1,0)"
    }
   },
   "counterRef": "I30",
   "nChecks": 20,
   "confirmRef": null,
   "solutionChart": null
  },
  {
   "n": 2,
   "title": "Basic arithmetic",
   "description": "GOAL: use formulas to calculate with the numbers in columns A and B.\nEvery formula starts with =. Use cell references, not typed numbers, e.g. in C8 type =A8+B8 and press Enter.\nFill the yellow cells: C = A+B, D = A-B, E = A*B, F = A/B. When the first row works, you can drag the formulas down to the other rows.",
   "firstRow": 7,
   "lastRow": 14,
   "cells": {
    "A7": {
     "v": "A",
     "role": "header"
    },
    "B7": {
     "v": "B",
     "role": "header"
    },
    "C7": {
     "v": "A + B",
     "role": "header"
    },
    "D7": {
     "v": "A - B",
     "role": "header"
    },
    "E7": {
     "v": "A * B",
     "role": "header"
    },
    "F7": {
     "v": "A / B",
     "role": "header"
    },
    "I7": {
     "v": "A",
     "role": "header"
    },
    "J7": {
     "v": "B",
     "role": "header"
    },
    "K7": {
     "v": "A + B",
     "role": "header"
    },
    "L7": {
     "v": "A - B",
     "role": "header"
    },
    "M7": {
     "v": "A * B",
     "role": "header"
    },
    "N7": {
     "v": "A / B",
     "role": "header"
    },
    "A8": {
     "v": 12
    },
    "B8": {
     "v": 4
    },
    "C8": {
     "v": null,
     "role": "input"
    },
    "D8": {
     "v": null,
     "role": "input"
    },
    "E8": {
     "v": null,
     "role": "input"
    },
    "F8": {
     "v": null,
     "role": "input"
    },
    "I8": {
     "v": 12
    },
    "J8": {
     "v": 4
    },
    "K8": {
     "v": "=I8+J8",
     "role": "sol-input"
    },
    "L8": {
     "v": "=I8-J8",
     "role": "sol-input"
    },
    "M8": {
     "v": "=I8*J8",
     "role": "sol-input"
    },
    "N8": {
     "v": "=I8/J8",
     "role": "sol-input"
    },
    "A9": {
     "v": 100
    },
    "B9": {
     "v": 25
    },
    "C9": {
     "v": null,
     "role": "input"
    },
    "D9": {
     "v": null,
     "role": "input"
    },
    "E9": {
     "v": null,
     "role": "input"
    },
    "F9": {
     "v": null,
     "role": "input"
    },
    "I9": {
     "v": 100
    },
    "J9": {
     "v": 25
    },
    "K9": {
     "v": "=I9+J9",
     "role": "sol-input"
    },
    "L9": {
     "v": "=I9-J9",
     "role": "sol-input"
    },
    "M9": {
     "v": "=I9*J9",
     "role": "sol-input"
    },
    "N9": {
     "v": "=I9/J9",
     "role": "sol-input"
    },
    "A10": {
     "v": 7
    },
    "B10": {
     "v": 2
    },
    "C10": {
     "v": null,
     "role": "input"
    },
    "D10": {
     "v": null,
     "role": "input"
    },
    "E10": {
     "v": null,
     "role": "input"
    },
    "F10": {
     "v": null,
     "role": "input"
    },
    "I10": {
     "v": 7
    },
    "J10": {
     "v": 2
    },
    "K10": {
     "v": "=I10+J10",
     "role": "sol-input"
    },
    "L10": {
     "v": "=I10-J10",
     "role": "sol-input"
    },
    "M10": {
     "v": "=I10*J10",
     "role": "sol-input"
    },
    "N10": {
     "v": "=I10/J10",
     "role": "sol-input"
    },
    "I12": {
     "v": "Formulas used in row 8: =A8+B8  =A8-B8  =A8*B8  =A8/B8",
     "role": "note"
    },
    "I15": {
     "v": "=IF(IF(ISNUMBER(C8),ABS(C8-K8)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D8),ABS(D8-L8)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(E8),ABS(E8-M8)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(F8),ABS(F8-N8)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(C9),ABS(C9-K9)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D9),ABS(D9-L9)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(E9),ABS(E9-M9)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(F9),ABS(F9-N9)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(C10),ABS(C10-K10)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D10),ABS(D10-L10)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(E10),ABS(E10-M10)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(F10),ABS(F10-N10)<0.001,FALSE),1,0)"
    }
   },
   "counterRef": "I15",
   "nChecks": 12,
   "confirmRef": null,
   "solutionChart": null
  },
  {
   "n": 3,
   "title": "SUM AVERAGE MIN MAX",
   "description": "GOAL: summarise half a year of household expenses with basic functions.\nIn the yellow cells type a function that works on the range B8:B13, for example =SUM(B8:B13).\nE8: total (SUM), E9: average (AVERAGE), E10: smallest (MIN), E11: largest (MAX), E12: how many months have a value (COUNT).\nTip: type =SUM( and then select the range with the mouse.",
   "firstRow": 7,
   "lastRow": 15,
   "cells": {
    "A7": {
     "v": "Month",
     "role": "header"
    },
    "B7": {
     "v": "Expenses",
     "role": "header"
    },
    "I7": {
     "v": "Month",
     "role": "header"
    },
    "J7": {
     "v": "Expenses",
     "role": "header"
    },
    "A8": {
     "v": "January"
    },
    "B8": {
     "v": 1250,
     "fmt": "#,##0"
    },
    "D8": {
     "v": "Total",
     "role": "label"
    },
    "E8": {
     "v": null,
     "role": "input",
     "fmt": "#,##0.00"
    },
    "I8": {
     "v": "January"
    },
    "J8": {
     "v": 1250,
     "fmt": "#,##0"
    },
    "L8": {
     "v": "Total",
     "role": "label"
    },
    "M8": {
     "v": "=SUM(J8:J13)",
     "role": "sol-input",
     "fmt": "#,##0.00"
    },
    "N8": {
     "v": "=SUM(B8:B13)",
     "role": "note"
    },
    "A9": {
     "v": "February"
    },
    "B9": {
     "v": 980,
     "fmt": "#,##0"
    },
    "D9": {
     "v": "Average",
     "role": "label"
    },
    "E9": {
     "v": null,
     "role": "input",
     "fmt": "#,##0.00"
    },
    "I9": {
     "v": "February"
    },
    "J9": {
     "v": 980,
     "fmt": "#,##0"
    },
    "L9": {
     "v": "Average",
     "role": "label"
    },
    "M9": {
     "v": "=AVERAGE(J8:J13)",
     "role": "sol-input",
     "fmt": "#,##0.00"
    },
    "N9": {
     "v": "=AVERAGE(B8:B13)",
     "role": "note"
    },
    "A10": {
     "v": "March"
    },
    "B10": {
     "v": 1105,
     "fmt": "#,##0"
    },
    "D10": {
     "v": "Smallest",
     "role": "label"
    },
    "E10": {
     "v": null,
     "role": "input",
     "fmt": "#,##0.00"
    },
    "I10": {
     "v": "March"
    },
    "J10": {
     "v": 1105,
     "fmt": "#,##0"
    },
    "L10": {
     "v": "Smallest",
     "role": "label"
    },
    "M10": {
     "v": "=MIN(J8:J13)",
     "role": "sol-input",
     "fmt": "#,##0.00"
    },
    "N10": {
     "v": "=MIN(B8:B13)",
     "role": "note"
    },
    "A11": {
     "v": "April"
    },
    "B11": {
     "v": 1430,
     "fmt": "#,##0"
    },
    "D11": {
     "v": "Largest",
     "role": "label"
    },
    "E11": {
     "v": null,
     "role": "input",
     "fmt": "#,##0.00"
    },
    "I11": {
     "v": "April"
    },
    "J11": {
     "v": 1430,
     "fmt": "#,##0"
    },
    "L11": {
     "v": "Largest",
     "role": "label"
    },
    "M11": {
     "v": "=MAX(J8:J13)",
     "role": "sol-input",
     "fmt": "#,##0.00"
    },
    "N11": {
     "v": "=MAX(B8:B13)",
     "role": "note"
    },
    "A12": {
     "v": "May"
    },
    "B12": {
     "v": 1010,
     "fmt": "#,##0"
    },
    "D12": {
     "v": "Count",
     "role": "label"
    },
    "E12": {
     "v": null,
     "role": "input",
     "fmt": "#,##0.00"
    },
    "I12": {
     "v": "May"
    },
    "J12": {
     "v": 1010,
     "fmt": "#,##0"
    },
    "L12": {
     "v": "Count",
     "role": "label"
    },
    "M12": {
     "v": "=COUNT(J8:J13)",
     "role": "sol-input",
     "fmt": "#,##0.00"
    },
    "N12": {
     "v": "=COUNT(B8:B13)",
     "role": "note"
    },
    "A13": {
     "v": "June"
    },
    "B13": {
     "v": 1320,
     "fmt": "#,##0"
    },
    "I13": {
     "v": "June"
    },
    "J13": {
     "v": 1320,
     "fmt": "#,##0"
    },
    "I16": {
     "v": "=IF(IF(ISNUMBER(E8),ABS(E8-M8)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(E9),ABS(E9-M9)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(E10),ABS(E10-M10)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(E11),ABS(E11-M11)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(E12),ABS(E12-M12)<0.001,FALSE),1,0)"
    }
   },
   "counterRef": "I16",
   "nChecks": 5,
   "confirmRef": null,
   "solutionChart": null
  },
  {
   "n": 4,
   "title": "Relative references",
   "description": "GOAL: calculate the value of each order line with ONE formula copied down.\n1) In D8 type =B8*C8 (price times quantity).  2) Drag the fill handle of D8 down to D13. Excel changes the row numbers automatically (=B9*C9, =B10*C10 ...): these are relative references.\n3) In D14 add the grand total of D8:D13 with SUM.",
   "firstRow": 7,
   "lastRow": 16,
   "cells": {
    "A7": {
     "v": "Product",
     "role": "header"
    },
    "B7": {
     "v": "Price",
     "role": "header"
    },
    "C7": {
     "v": "Quantity",
     "role": "header"
    },
    "D7": {
     "v": "Line total",
     "role": "header"
    },
    "I7": {
     "v": "Product",
     "role": "header"
    },
    "J7": {
     "v": "Price",
     "role": "header"
    },
    "K7": {
     "v": "Quantity",
     "role": "header"
    },
    "L7": {
     "v": "Line total",
     "role": "header"
    },
    "A8": {
     "v": "Pen"
    },
    "B8": {
     "v": 2.5,
     "fmt": "0.00"
    },
    "C8": {
     "v": 10
    },
    "D8": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I8": {
     "v": "Pen"
    },
    "J8": {
     "v": 2.5,
     "fmt": "0.00"
    },
    "K8": {
     "v": 10
    },
    "L8": {
     "v": "=J8*K8",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "M8": {
     "v": "D8: =B8*C8, then filled down",
     "role": "note"
    },
    "A9": {
     "v": "Notebook"
    },
    "B9": {
     "v": 6.0,
     "fmt": "0.00"
    },
    "C9": {
     "v": 4
    },
    "D9": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I9": {
     "v": "Notebook"
    },
    "J9": {
     "v": 6.0,
     "fmt": "0.00"
    },
    "K9": {
     "v": 4
    },
    "L9": {
     "v": "=J9*K9",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "A10": {
     "v": "Stapler"
    },
    "B10": {
     "v": 18.9,
     "fmt": "0.00"
    },
    "C10": {
     "v": 1
    },
    "D10": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I10": {
     "v": "Stapler"
    },
    "J10": {
     "v": 18.9,
     "fmt": "0.00"
    },
    "K10": {
     "v": 1
    },
    "L10": {
     "v": "=J10*K10",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "A11": {
     "v": "Folder"
    },
    "B11": {
     "v": 3.2,
     "fmt": "0.00"
    },
    "C11": {
     "v": 12
    },
    "D11": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I11": {
     "v": "Folder"
    },
    "J11": {
     "v": 3.2,
     "fmt": "0.00"
    },
    "K11": {
     "v": 12
    },
    "L11": {
     "v": "=J11*K11",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "A12": {
     "v": "Marker"
    },
    "B12": {
     "v": 4.75,
     "fmt": "0.00"
    },
    "C12": {
     "v": 6
    },
    "D12": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I12": {
     "v": "Marker"
    },
    "J12": {
     "v": 4.75,
     "fmt": "0.00"
    },
    "K12": {
     "v": 6
    },
    "L12": {
     "v": "=J12*K12",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "A13": {
     "v": "Paper (pack)"
    },
    "B13": {
     "v": 21.0,
     "fmt": "0.00"
    },
    "C13": {
     "v": 2
    },
    "D13": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I13": {
     "v": "Paper (pack)"
    },
    "J13": {
     "v": 21.0,
     "fmt": "0.00"
    },
    "K13": {
     "v": 2
    },
    "L13": {
     "v": "=J13*K13",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "C14": {
     "v": "Grand total",
     "role": "label"
    },
    "D14": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "K14": {
     "v": "Grand total",
     "role": "label"
    },
    "L14": {
     "v": "=SUM(L8:L13)",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "M14": {
     "v": "=SUM(D8:D13)",
     "role": "note"
    },
    "I17": {
     "v": "=IF(IF(ISNUMBER(D8),ABS(D8-L8)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D9),ABS(D9-L9)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D10),ABS(D10-L10)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D11),ABS(D11-L11)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D12),ABS(D12-L12)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D13),ABS(D13-L13)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D14),ABS(D14-L14)<0.001,FALSE),1,0)"
    }
   },
   "counterRef": "I17",
   "nChecks": 7,
   "confirmRef": null,
   "solutionChart": null
  },
  {
   "n": 5,
   "title": "Absolute references",
   "description": "GOAL: add VAT to every net price using the single rate stored in B7.\nIn C10 type =B10*$B$7 and fill it down to C15. The $ signs lock the reference to B7, so it does not move when you copy the formula (press F4 while editing a reference to add $ quickly).\nIn D10:D15 calculate the gross price = net price + VAT. Try it: change the rate in B7 and watch all results update.",
   "firstRow": 7,
   "lastRow": 17,
   "cells": {
    "A7": {
     "v": "VAT rate",
     "role": "label"
    },
    "B7": {
     "v": 0.23,
     "fmt": "0%"
    },
    "I7": {
     "v": "VAT rate",
     "role": "label"
    },
    "J7": {
     "v": 0.23,
     "fmt": "0%"
    },
    "A9": {
     "v": "Product",
     "role": "header"
    },
    "B9": {
     "v": "Net price",
     "role": "header"
    },
    "C9": {
     "v": "VAT",
     "role": "header"
    },
    "D9": {
     "v": "Gross price",
     "role": "header"
    },
    "I9": {
     "v": "Product",
     "role": "header"
    },
    "J9": {
     "v": "Net price",
     "role": "header"
    },
    "K9": {
     "v": "VAT",
     "role": "header"
    },
    "L9": {
     "v": "Gross price",
     "role": "header"
    },
    "A10": {
     "v": "Laptop"
    },
    "B10": {
     "v": 3200,
     "fmt": "0.00"
    },
    "C10": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "D10": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I10": {
     "v": "Laptop"
    },
    "J10": {
     "v": 3200,
     "fmt": "0.00"
    },
    "K10": {
     "v": "=J10*$J$7",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "L10": {
     "v": "=J10+K10",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "M10": {
     "v": "C10: =B10*$B$7   D10: =B10+C10",
     "role": "note"
    },
    "A11": {
     "v": "Mouse"
    },
    "B11": {
     "v": 89,
     "fmt": "0.00"
    },
    "C11": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "D11": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I11": {
     "v": "Mouse"
    },
    "J11": {
     "v": 89,
     "fmt": "0.00"
    },
    "K11": {
     "v": "=J11*$J$7",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "L11": {
     "v": "=J11+K11",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "M11": {
     "v": "then fill both down to row 15",
     "role": "note"
    },
    "A12": {
     "v": "Keyboard"
    },
    "B12": {
     "v": 249,
     "fmt": "0.00"
    },
    "C12": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "D12": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I12": {
     "v": "Keyboard"
    },
    "J12": {
     "v": 249,
     "fmt": "0.00"
    },
    "K12": {
     "v": "=J12*$J$7",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "L12": {
     "v": "=J12+K12",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "A13": {
     "v": "Monitor"
    },
    "B13": {
     "v": 1150,
     "fmt": "0.00"
    },
    "C13": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "D13": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I13": {
     "v": "Monitor"
    },
    "J13": {
     "v": 1150,
     "fmt": "0.00"
    },
    "K13": {
     "v": "=J13*$J$7",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "L13": {
     "v": "=J13+K13",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "A14": {
     "v": "Headset"
    },
    "B14": {
     "v": 310,
     "fmt": "0.00"
    },
    "C14": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "D14": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I14": {
     "v": "Headset"
    },
    "J14": {
     "v": 310,
     "fmt": "0.00"
    },
    "K14": {
     "v": "=J14*$J$7",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "L14": {
     "v": "=J14+K14",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "A15": {
     "v": "Webcam"
    },
    "B15": {
     "v": 199,
     "fmt": "0.00"
    },
    "C15": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "D15": {
     "v": null,
     "role": "input",
     "fmt": "0.00"
    },
    "I15": {
     "v": "Webcam"
    },
    "J15": {
     "v": 199,
     "fmt": "0.00"
    },
    "K15": {
     "v": "=J15*$J$7",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "L15": {
     "v": "=J15+K15",
     "role": "sol-input",
     "fmt": "0.00"
    },
    "I18": {
     "v": "=IF(IF(ISNUMBER(C10),ABS(C10-K10)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D10),ABS(D10-L10)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(C11),ABS(C11-K11)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D11),ABS(D11-L11)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(C12),ABS(C12-K12)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D12),ABS(D12-L12)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(C13),ABS(C13-K13)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D13),ABS(D13-L13)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(C14),ABS(C14-K14)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D14),ABS(D14-L14)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(C15),ABS(C15-K15)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D15),ABS(D15-L15)<0.001,FALSE),1,0)"
    }
   },
   "counterRef": "I18",
   "nChecks": 12,
   "confirmRef": null,
   "solutionChart": null
  },
  {
   "n": 6,
   "title": "IF function",
   "description": "GOAL: decide for every student whether they passed the exam.\nIn C9 type =IF(B9>=$E$7,\"Pass\",\"Fail\") and fill it down to C16. IF(test, value_if_true, value_if_false) checks a condition and returns one of two answers.\nThe pass mark is in E7 (locked with $). Then in E9 count the students who passed: =COUNTIF(C9:C16,\"Pass\").",
   "firstRow": 7,
   "lastRow": 20,
   "cells": {
    "D7": {
     "v": "Pass mark",
     "role": "label"
    },
    "E7": {
     "v": 50
    },
    "L7": {
     "v": "Pass mark",
     "role": "label"
    },
    "M7": {
     "v": 50
    },
    "A8": {
     "v": "Student",
     "role": "header"
    },
    "B8": {
     "v": "Score",
     "role": "header"
    },
    "C8": {
     "v": "Result",
     "role": "header"
    },
    "I8": {
     "v": "Student",
     "role": "header"
    },
    "J8": {
     "v": "Score",
     "role": "header"
    },
    "K8": {
     "v": "Result",
     "role": "header"
    },
    "A9": {
     "v": "Anna"
    },
    "B9": {
     "v": 72
    },
    "C9": {
     "v": null,
     "role": "input"
    },
    "D9": {
     "v": "Passed",
     "role": "label"
    },
    "E9": {
     "v": null,
     "role": "input"
    },
    "I9": {
     "v": "Anna"
    },
    "J9": {
     "v": 72
    },
    "K9": {
     "v": "=IF(J9>=$M$7,\"Pass\",\"Fail\")",
     "role": "sol-input"
    },
    "L9": {
     "v": "Passed",
     "role": "label"
    },
    "M9": {
     "v": "=COUNTIF(K9:K16,\"Pass\")",
     "role": "sol-input"
    },
    "A10": {
     "v": "Ben"
    },
    "B10": {
     "v": 45
    },
    "C10": {
     "v": null,
     "role": "input"
    },
    "I10": {
     "v": "Ben"
    },
    "J10": {
     "v": 45
    },
    "K10": {
     "v": "=IF(J10>=$M$7,\"Pass\",\"Fail\")",
     "role": "sol-input"
    },
    "A11": {
     "v": "Clara"
    },
    "B11": {
     "v": 50
    },
    "C11": {
     "v": null,
     "role": "input"
    },
    "I11": {
     "v": "Clara"
    },
    "J11": {
     "v": 50
    },
    "K11": {
     "v": "=IF(J11>=$M$7,\"Pass\",\"Fail\")",
     "role": "sol-input"
    },
    "A12": {
     "v": "David"
    },
    "B12": {
     "v": 38
    },
    "C12": {
     "v": null,
     "role": "input"
    },
    "I12": {
     "v": "David"
    },
    "J12": {
     "v": 38
    },
    "K12": {
     "v": "=IF(J12>=$M$7,\"Pass\",\"Fail\")",
     "role": "sol-input"
    },
    "A13": {
     "v": "Ewa"
    },
    "B13": {
     "v": 91
    },
    "C13": {
     "v": null,
     "role": "input"
    },
    "I13": {
     "v": "Ewa"
    },
    "J13": {
     "v": 91
    },
    "K13": {
     "v": "=IF(J13>=$M$7,\"Pass\",\"Fail\")",
     "role": "sol-input"
    },
    "A14": {
     "v": "Frank"
    },
    "B14": {
     "v": 64
    },
    "C14": {
     "v": null,
     "role": "input"
    },
    "I14": {
     "v": "Frank"
    },
    "J14": {
     "v": 64
    },
    "K14": {
     "v": "=IF(J14>=$M$7,\"Pass\",\"Fail\")",
     "role": "sol-input"
    },
    "A15": {
     "v": "Greta"
    },
    "B15": {
     "v": 49
    },
    "C15": {
     "v": null,
     "role": "input"
    },
    "I15": {
     "v": "Greta"
    },
    "J15": {
     "v": 49
    },
    "K15": {
     "v": "=IF(J15>=$M$7,\"Pass\",\"Fail\")",
     "role": "sol-input"
    },
    "A16": {
     "v": "Hugo"
    },
    "B16": {
     "v": 83
    },
    "C16": {
     "v": null,
     "role": "input"
    },
    "I16": {
     "v": "Hugo"
    },
    "J16": {
     "v": 83
    },
    "K16": {
     "v": "=IF(J16>=$M$7,\"Pass\",\"Fail\")",
     "role": "sol-input"
    },
    "I18": {
     "v": "C9: =IF(B9>=$E$7,\"Pass\",\"Fail\")  then fill down",
     "role": "note"
    },
    "I21": {
     "v": "=IF(IF(C9=\"\",FALSE,LOWER(TRIM(C9))=LOWER(K9)),1,0)+IF(IF(C10=\"\",FALSE,LOWER(TRIM(C10))=LOWER(K10)),1,0)+IF(IF(C11=\"\",FALSE,LOWER(TRIM(C11))=LOWER(K11)),1,0)+IF(IF(C12=\"\",FALSE,LOWER(TRIM(C12))=LOWER(K12)),1,0)+IF(IF(C13=\"\",FALSE,LOWER(TRIM(C13))=LOWER(K13)),1,0)+IF(IF(C14=\"\",FALSE,LOWER(TRIM(C14))=LOWER(K14)),1,0)+IF(IF(C15=\"\",FALSE,LOWER(TRIM(C15))=LOWER(K15)),1,0)+IF(IF(C16=\"\",FALSE,LOWER(TRIM(C16))=LOWER(K16)),1,0)+IF(IF(ISNUMBER(E9),ABS(E9-M9)<0.001,FALSE),1,0)"
    }
   },
   "counterRef": "I21",
   "nChecks": 9,
   "confirmRef": null,
   "solutionChart": null
  },
  {
   "n": 7,
   "title": "COUNTIF and SUMIF",
   "description": "GOAL: summarise sales per region.\nE8: how many sales were made in the region named in D8: =COUNTIF($A$8:$A$17,D8)\nF8: the total amount for that region: =SUMIF($A$8:$A$17,D8,$B$8:$B$17)\nFill both formulas down to row 10. In E11 and F11 add the totals with SUM and compare them with the whole list - they should match.",
   "firstRow": 7,
   "lastRow": 19,
   "cells": {
    "A7": {
     "v": "Region",
     "role": "header"
    },
    "B7": {
     "v": "Amount",
     "role": "header"
    },
    "D7": {
     "v": "Region",
     "role": "header"
    },
    "E7": {
     "v": "Sales count",
     "role": "header"
    },
    "F7": {
     "v": "Total amount",
     "role": "header"
    },
    "I7": {
     "v": "Region",
     "role": "header"
    },
    "J7": {
     "v": "Amount",
     "role": "header"
    },
    "L7": {
     "v": "Region",
     "role": "header"
    },
    "M7": {
     "v": "Sales count",
     "role": "header"
    },
    "N7": {
     "v": "Total amount",
     "role": "header"
    },
    "A8": {
     "v": "North"
    },
    "B8": {
     "v": 120
    },
    "D8": {
     "v": "North"
    },
    "E8": {
     "v": null,
     "role": "input"
    },
    "F8": {
     "v": null,
     "role": "input"
    },
    "I8": {
     "v": "North"
    },
    "J8": {
     "v": 120
    },
    "L8": {
     "v": "North"
    },
    "M8": {
     "v": "=COUNTIF($I$8:$I$17,L8)",
     "role": "sol-input"
    },
    "N8": {
     "v": "=SUMIF($I$8:$I$17,L8,$J$8:$J$17)",
     "role": "sol-input"
    },
    "A9": {
     "v": "South"
    },
    "B9": {
     "v": 340
    },
    "D9": {
     "v": "South"
    },
    "E9": {
     "v": null,
     "role": "input"
    },
    "F9": {
     "v": null,
     "role": "input"
    },
    "I9": {
     "v": "South"
    },
    "J9": {
     "v": 340
    },
    "L9": {
     "v": "South"
    },
    "M9": {
     "v": "=COUNTIF($I$8:$I$17,L9)",
     "role": "sol-input"
    },
    "N9": {
     "v": "=SUMIF($I$8:$I$17,L9,$J$8:$J$17)",
     "role": "sol-input"
    },
    "A10": {
     "v": "North"
    },
    "B10": {
     "v": 75
    },
    "D10": {
     "v": "West"
    },
    "E10": {
     "v": null,
     "role": "input"
    },
    "F10": {
     "v": null,
     "role": "input"
    },
    "I10": {
     "v": "North"
    },
    "J10": {
     "v": 75
    },
    "L10": {
     "v": "West"
    },
    "M10": {
     "v": "=COUNTIF($I$8:$I$17,L10)",
     "role": "sol-input"
    },
    "N10": {
     "v": "=SUMIF($I$8:$I$17,L10,$J$8:$J$17)",
     "role": "sol-input"
    },
    "A11": {
     "v": "West"
    },
    "B11": {
     "v": 210
    },
    "D11": {
     "v": "All",
     "role": "label"
    },
    "E11": {
     "v": null,
     "role": "input"
    },
    "F11": {
     "v": null,
     "role": "input"
    },
    "I11": {
     "v": "West"
    },
    "J11": {
     "v": 210
    },
    "L11": {
     "v": "All",
     "role": "label"
    },
    "M11": {
     "v": "=SUM(M8:M10)",
     "role": "sol-input"
    },
    "N11": {
     "v": "=SUM(N8:N10)",
     "role": "sol-input"
    },
    "A12": {
     "v": "South"
    },
    "B12": {
     "v": 95
    },
    "I12": {
     "v": "South"
    },
    "J12": {
     "v": 95
    },
    "A13": {
     "v": "West"
    },
    "B13": {
     "v": 160
    },
    "I13": {
     "v": "West"
    },
    "J13": {
     "v": 160
    },
    "L13": {
     "v": "E8: =COUNTIF($A$8:$A$17,D8)",
     "role": "note"
    },
    "A14": {
     "v": "North"
    },
    "B14": {
     "v": 300
    },
    "I14": {
     "v": "North"
    },
    "J14": {
     "v": 300
    },
    "L14": {
     "v": "F8: =SUMIF($A$8:$A$17,D8,$B$8:$B$17)",
     "role": "note"
    },
    "A15": {
     "v": "South"
    },
    "B15": {
     "v": 50
    },
    "I15": {
     "v": "South"
    },
    "J15": {
     "v": 50
    },
    "A16": {
     "v": "West"
    },
    "B16": {
     "v": 85
    },
    "I16": {
     "v": "West"
    },
    "J16": {
     "v": 85
    },
    "A17": {
     "v": "North"
    },
    "B17": {
     "v": 140
    },
    "I17": {
     "v": "North"
    },
    "J17": {
     "v": 140
    },
    "I20": {
     "v": "=IF(IF(ISNUMBER(E8),ABS(E8-M8)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(F8),ABS(F8-N8)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(E9),ABS(E9-M9)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(F9),ABS(F9-N9)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(E10),ABS(E10-M10)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(F10),ABS(F10-N10)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(E11),ABS(E11-M11)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(F11),ABS(F11-N11)<0.001,FALSE),1,0)"
    }
   },
   "counterRef": "I20",
   "nChecks": 8,
   "confirmRef": null,
   "solutionChart": null
  },
  {
   "n": 8,
   "title": "Text functions",
   "description": "GOAL: build new text from first and last names.\nC: full name with a space between, e.g. =A8&\" \"&B8 (the & sign joins text).  D: last name in capital letters: =UPPER(B8).  E: initials like \"J.S.\": =LEFT(A8,1)&\".\"&LEFT(B8,1)&\".\"  F: number of characters in the full name: =LEN(C8).\nWrite the formulas in row 8 and fill them down to row 12. Upper/lower case matters here.",
   "firstRow": 7,
   "lastRow": 16,
   "cells": {
    "A7": {
     "v": "First name",
     "role": "header"
    },
    "B7": {
     "v": "Last name",
     "role": "header"
    },
    "C7": {
     "v": "Full name",
     "role": "header"
    },
    "D7": {
     "v": "LAST NAME",
     "role": "header"
    },
    "E7": {
     "v": "Initials",
     "role": "header"
    },
    "F7": {
     "v": "Length",
     "role": "header"
    },
    "I7": {
     "v": "First name",
     "role": "header"
    },
    "J7": {
     "v": "Last name",
     "role": "header"
    },
    "K7": {
     "v": "Full name",
     "role": "header"
    },
    "L7": {
     "v": "LAST NAME",
     "role": "header"
    },
    "M7": {
     "v": "Initials",
     "role": "header"
    },
    "N7": {
     "v": "Length",
     "role": "header"
    },
    "A8": {
     "v": "John"
    },
    "B8": {
     "v": "Smith"
    },
    "C8": {
     "v": null,
     "role": "input"
    },
    "D8": {
     "v": null,
     "role": "input"
    },
    "E8": {
     "v": null,
     "role": "input"
    },
    "F8": {
     "v": null,
     "role": "input"
    },
    "I8": {
     "v": "John"
    },
    "J8": {
     "v": "Smith"
    },
    "K8": {
     "v": "=I8&\" \"&J8",
     "role": "sol-input"
    },
    "L8": {
     "v": "=UPPER(J8)",
     "role": "sol-input"
    },
    "M8": {
     "v": "=LEFT(I8,1)&\".\"&LEFT(J8,1)&\".\"",
     "role": "sol-input"
    },
    "N8": {
     "v": "=LEN(K8)",
     "role": "sol-input"
    },
    "A9": {
     "v": "Maria"
    },
    "B9": {
     "v": "Garcia"
    },
    "C9": {
     "v": null,
     "role": "input"
    },
    "D9": {
     "v": null,
     "role": "input"
    },
    "E9": {
     "v": null,
     "role": "input"
    },
    "F9": {
     "v": null,
     "role": "input"
    },
    "I9": {
     "v": "Maria"
    },
    "J9": {
     "v": "Garcia"
    },
    "K9": {
     "v": "=I9&\" \"&J9",
     "role": "sol-input"
    },
    "L9": {
     "v": "=UPPER(J9)",
     "role": "sol-input"
    },
    "M9": {
     "v": "=LEFT(I9,1)&\".\"&LEFT(J9,1)&\".\"",
     "role": "sol-input"
    },
    "N9": {
     "v": "=LEN(K9)",
     "role": "sol-input"
    },
    "A10": {
     "v": "Piotr"
    },
    "B10": {
     "v": "Nowak"
    },
    "C10": {
     "v": null,
     "role": "input"
    },
    "D10": {
     "v": null,
     "role": "input"
    },
    "E10": {
     "v": null,
     "role": "input"
    },
    "F10": {
     "v": null,
     "role": "input"
    },
    "I10": {
     "v": "Piotr"
    },
    "J10": {
     "v": "Nowak"
    },
    "K10": {
     "v": "=I10&\" \"&J10",
     "role": "sol-input"
    },
    "L10": {
     "v": "=UPPER(J10)",
     "role": "sol-input"
    },
    "M10": {
     "v": "=LEFT(I10,1)&\".\"&LEFT(J10,1)&\".\"",
     "role": "sol-input"
    },
    "N10": {
     "v": "=LEN(K10)",
     "role": "sol-input"
    },
    "A11": {
     "v": "Aiko"
    },
    "B11": {
     "v": "Tanaka"
    },
    "C11": {
     "v": null,
     "role": "input"
    },
    "D11": {
     "v": null,
     "role": "input"
    },
    "E11": {
     "v": null,
     "role": "input"
    },
    "F11": {
     "v": null,
     "role": "input"
    },
    "I11": {
     "v": "Aiko"
    },
    "J11": {
     "v": "Tanaka"
    },
    "K11": {
     "v": "=I11&\" \"&J11",
     "role": "sol-input"
    },
    "L11": {
     "v": "=UPPER(J11)",
     "role": "sol-input"
    },
    "M11": {
     "v": "=LEFT(I11,1)&\".\"&LEFT(J11,1)&\".\"",
     "role": "sol-input"
    },
    "N11": {
     "v": "=LEN(K11)",
     "role": "sol-input"
    },
    "A12": {
     "v": "Lena"
    },
    "B12": {
     "v": "Fischer"
    },
    "C12": {
     "v": null,
     "role": "input"
    },
    "D12": {
     "v": null,
     "role": "input"
    },
    "E12": {
     "v": null,
     "role": "input"
    },
    "F12": {
     "v": null,
     "role": "input"
    },
    "I12": {
     "v": "Lena"
    },
    "J12": {
     "v": "Fischer"
    },
    "K12": {
     "v": "=I12&\" \"&J12",
     "role": "sol-input"
    },
    "L12": {
     "v": "=UPPER(J12)",
     "role": "sol-input"
    },
    "M12": {
     "v": "=LEFT(I12,1)&\".\"&LEFT(J12,1)&\".\"",
     "role": "sol-input"
    },
    "N12": {
     "v": "=LEN(K12)",
     "role": "sol-input"
    },
    "I14": {
     "v": "Row 8: =A8&\" \"&B8   =UPPER(B8)   =LEFT(A8,1)&\".\"&LEFT(B8,1)&\".\"   =LEN(C8)",
     "role": "note"
    },
    "I17": {
     "v": "=IF(IF(C8=\"\",FALSE,EXACT(TRIM(C8),K8)),1,0)+IF(IF(D8=\"\",FALSE,EXACT(TRIM(D8),L8)),1,0)+IF(IF(E8=\"\",FALSE,EXACT(TRIM(E8),M8)),1,0)+IF(IF(ISNUMBER(F8),ABS(F8-N8)<0.001,FALSE),1,0)+IF(IF(C9=\"\",FALSE,EXACT(TRIM(C9),K9)),1,0)+IF(IF(D9=\"\",FALSE,EXACT(TRIM(D9),L9)),1,0)+IF(IF(E9=\"\",FALSE,EXACT(TRIM(E9),M9)),1,0)+IF(IF(ISNUMBER(F9),ABS(F9-N9)<0.001,FALSE),1,0)+IF(IF(C10=\"\",FALSE,EXACT(TRIM(C10),K10)),1,0)+IF(IF(D10=\"\",FALSE,EXACT(TRIM(D10),L10)),1,0)+IF(IF(E10=\"\",FALSE,EXACT(TRIM(E10),M10)),1,0)+IF(IF(ISNUMBER(F10),ABS(F10-N10)<0.001,FALSE),1,0)+IF(IF(C11=\"\",FALSE,EXACT(TRIM(C11),K11)),1,0)+IF(IF(D11=\"\",FALSE,EXACT(TRIM(D11),L11)),1,0)+IF(IF(E11=\"\",FALSE,EXACT(TRIM(E11),M11)),1,0)+IF(IF(ISNUMBER(F11),ABS(F11-N11)<0.001,FALSE),1,0)+IF(IF(C12=\"\",FALSE,EXACT(TRIM(C12),K12)),1,0)+IF(IF(D12=\"\",FALSE,EXACT(TRIM(D12),L12)),1,0)+IF(IF(E12=\"\",FALSE,EXACT(TRIM(E12),M12)),1,0)+IF(IF(ISNUMBER(F12),ABS(F12-N12)<0.001,FALSE),1,0)"
    }
   },
   "counterRef": "I17",
   "nChecks": 20,
   "confirmRef": null,
   "solutionChart": null
  },
  {
   "n": 9,
   "title": "Sorting",
   "description": "GOAL: sort the table so the best score is at the top.\n1) Click any cell inside the table A7:C15.  2) Go to Data > Sort.  3) Make sure \"My data has headers\" is ticked, sort by \"Score\", order \"Largest to Smallest\", click OK.\nWhole rows move together, so each name keeps its city and score. Bonus (not checked): try Data > Filter and show only people from one city.",
   "firstRow": 7,
   "lastRow": 19,
   "cells": {
    "A7": {
     "v": "Name",
     "role": "header"
    },
    "B7": {
     "v": "City",
     "role": "header"
    },
    "C7": {
     "v": "Score",
     "role": "header"
    },
    "I7": {
     "v": "Name",
     "role": "header"
    },
    "J7": {
     "v": "City",
     "role": "header"
    },
    "K7": {
     "v": "Score",
     "role": "header"
    },
    "A8": {
     "v": "Olivia",
     "role": "input"
    },
    "B8": {
     "v": "Berlin",
     "role": "input"
    },
    "C8": {
     "v": 68,
     "role": "input"
    },
    "I8": {
     "v": "Lucas",
     "role": "sol-input"
    },
    "J8": {
     "v": "Paris",
     "role": "sol-input"
    },
    "K8": {
     "v": 99,
     "role": "sol-input"
    },
    "A9": {
     "v": "Liam",
     "role": "input"
    },
    "B9": {
     "v": "Warsaw",
     "role": "input"
    },
    "C9": {
     "v": 92,
     "role": "input"
    },
    "I9": {
     "v": "Liam",
     "role": "sol-input"
    },
    "J9": {
     "v": "Warsaw",
     "role": "sol-input"
    },
    "K9": {
     "v": 92,
     "role": "sol-input"
    },
    "A10": {
     "v": "Noah",
     "role": "input"
    },
    "B10": {
     "v": "Paris",
     "role": "input"
    },
    "C10": {
     "v": 55,
     "role": "input"
    },
    "I10": {
     "v": "Leo",
     "role": "sol-input"
    },
    "J10": {
     "v": "Rome",
     "role": "sol-input"
    },
    "K10": {
     "v": 86,
     "role": "sol-input"
    },
    "A11": {
     "v": "Emma",
     "role": "input"
    },
    "B11": {
     "v": "Warsaw",
     "role": "input"
    },
    "C11": {
     "v": 81,
     "role": "input"
    },
    "I11": {
     "v": "Emma",
     "role": "sol-input"
    },
    "J11": {
     "v": "Warsaw",
     "role": "sol-input"
    },
    "K11": {
     "v": 81,
     "role": "sol-input"
    },
    "A12": {
     "v": "Ava",
     "role": "input"
    },
    "B12": {
     "v": "Berlin",
     "role": "input"
    },
    "C12": {
     "v": 74,
     "role": "input"
    },
    "I12": {
     "v": "Ava",
     "role": "sol-input"
    },
    "J12": {
     "v": "Berlin",
     "role": "sol-input"
    },
    "K12": {
     "v": 74,
     "role": "sol-input"
    },
    "A13": {
     "v": "Lucas",
     "role": "input"
    },
    "B13": {
     "v": "Paris",
     "role": "input"
    },
    "C13": {
     "v": 99,
     "role": "input"
    },
    "I13": {
     "v": "Olivia",
     "role": "sol-input"
    },
    "J13": {
     "v": "Berlin",
     "role": "sol-input"
    },
    "K13": {
     "v": 68,
     "role": "sol-input"
    },
    "A14": {
     "v": "Mia",
     "role": "input"
    },
    "B14": {
     "v": "Rome",
     "role": "input"
    },
    "C14": {
     "v": 47,
     "role": "input"
    },
    "I14": {
     "v": "Noah",
     "role": "sol-input"
    },
    "J14": {
     "v": "Paris",
     "role": "sol-input"
    },
    "K14": {
     "v": 55,
     "role": "sol-input"
    },
    "A15": {
     "v": "Leo",
     "role": "input"
    },
    "B15": {
     "v": "Rome",
     "role": "input"
    },
    "C15": {
     "v": 86,
     "role": "input"
    },
    "I15": {
     "v": "Mia",
     "role": "sol-input"
    },
    "J15": {
     "v": "Rome",
     "role": "sol-input"
    },
    "K15": {
     "v": 47,
     "role": "sol-input"
    },
    "I17": {
     "v": "Data > Sort > by Score, Largest to Smallest",
     "role": "note"
    },
    "I20": {
     "v": "=IF(IF(A8=\"\",FALSE,EXACT(TRIM(A8),I8)),1,0)+IF(IF(B8=\"\",FALSE,EXACT(TRIM(B8),J8)),1,0)+IF(IF(ISNUMBER(C8),ABS(C8-K8)<0.001,FALSE),1,0)+IF(IF(A9=\"\",FALSE,EXACT(TRIM(A9),I9)),1,0)+IF(IF(B9=\"\",FALSE,EXACT(TRIM(B9),J9)),1,0)+IF(IF(ISNUMBER(C9),ABS(C9-K9)<0.001,FALSE),1,0)+IF(IF(A10=\"\",FALSE,EXACT(TRIM(A10),I10)),1,0)+IF(IF(B10=\"\",FALSE,EXACT(TRIM(B10),J10)),1,0)+IF(IF(ISNUMBER(C10),ABS(C10-K10)<0.001,FALSE),1,0)+IF(IF(A11=\"\",FALSE,EXACT(TRIM(A11),I11)),1,0)+IF(IF(B11=\"\",FALSE,EXACT(TRIM(B11),J11)),1,0)+IF(IF(ISNUMBER(C11),ABS(C11-K11)<0.001,FALSE),1,0)+IF(IF(A12=\"\",FALSE,EXACT(TRIM(A12),I12)),1,0)+IF(IF(B12=\"\",FALSE,EXACT(TRIM(B12),J12)),1,0)+IF(IF(ISNUMBER(C12),ABS(C12-K12)<0.001,FALSE),1,0)+IF(IF(A13=\"\",FALSE,EXACT(TRIM(A13),I13)),1,0)+IF(IF(B13=\"\",FALSE,EXACT(TRIM(B13),J13)),1,0)+IF(IF(ISNUMBER(C13),ABS(C13-K13)<0.001,FALSE),1,0)+IF(IF(A14=\"\",FALSE,EXACT(TRIM(A14),I14)),1,0)+IF(IF(B14=\"\",FALSE,EXACT(TRIM(B14),J14)),1,0)+IF(IF(ISNUMBER(C14),ABS(C14-K14)<0.001,FALSE),1,0)+IF(IF(A15=\"\",FALSE,EXACT(TRIM(A15),I15)),1,0)+IF(IF(B15=\"\",FALSE,EXACT(TRIM(B15),J15)),1,0)+IF(IF(ISNUMBER(C15),ABS(C15-K15)<0.001,FALSE),1,0)"
    }
   },
   "counterRef": "I20",
   "nChecks": 24,
   "confirmRef": null,
   "solutionChart": null
  },
  {
   "n": 10,
   "title": "Line chart",
   "description": "GOAL: show how total monthly sales change over time on a line chart.\n1) In D8:D13 calculate Total = Product A + Product B (=B8+C8, fill down).  2) Select A7:A13, hold Ctrl and select D7:D13.  3) Go to Insert > Chart > Line and pick a simple line chart.  4) Give it the title \"Total sales\" and place it below the table.\n5) Formulas can't see charts, so when your chart is ready type done in the yellow cell D16.",
   "firstRow": 7,
   "lastRow": 18,
   "cells": {
    "A7": {
     "v": "Month",
     "role": "header"
    },
    "B7": {
     "v": "Product A",
     "role": "header"
    },
    "C7": {
     "v": "Product B",
     "role": "header"
    },
    "D7": {
     "v": "Total",
     "role": "header"
    },
    "I7": {
     "v": "Month",
     "role": "header"
    },
    "J7": {
     "v": "Product A",
     "role": "header"
    },
    "K7": {
     "v": "Product B",
     "role": "header"
    },
    "L7": {
     "v": "Total",
     "role": "header"
    },
    "A8": {
     "v": "Jan"
    },
    "B8": {
     "v": 420
    },
    "C8": {
     "v": 310
    },
    "D8": {
     "v": null,
     "role": "input"
    },
    "I8": {
     "v": "Jan"
    },
    "J8": {
     "v": 420
    },
    "K8": {
     "v": 310
    },
    "L8": {
     "v": "=J8+K8",
     "role": "sol-input"
    },
    "A9": {
     "v": "Feb"
    },
    "B9": {
     "v": 380
    },
    "C9": {
     "v": 290
    },
    "D9": {
     "v": null,
     "role": "input"
    },
    "I9": {
     "v": "Feb"
    },
    "J9": {
     "v": 380
    },
    "K9": {
     "v": 290
    },
    "L9": {
     "v": "=J9+K9",
     "role": "sol-input"
    },
    "A10": {
     "v": "Mar"
    },
    "B10": {
     "v": 510
    },
    "C10": {
     "v": 350
    },
    "D10": {
     "v": null,
     "role": "input"
    },
    "I10": {
     "v": "Mar"
    },
    "J10": {
     "v": 510
    },
    "K10": {
     "v": 350
    },
    "L10": {
     "v": "=J10+K10",
     "role": "sol-input"
    },
    "A11": {
     "v": "Apr"
    },
    "B11": {
     "v": 470
    },
    "C11": {
     "v": 400
    },
    "D11": {
     "v": null,
     "role": "input"
    },
    "I11": {
     "v": "Apr"
    },
    "J11": {
     "v": 470
    },
    "K11": {
     "v": 400
    },
    "L11": {
     "v": "=J11+K11",
     "role": "sol-input"
    },
    "A12": {
     "v": "May"
    },
    "B12": {
     "v": 620
    },
    "C12": {
     "v": 430
    },
    "D12": {
     "v": null,
     "role": "input"
    },
    "I12": {
     "v": "May"
    },
    "J12": {
     "v": 620
    },
    "K12": {
     "v": 430
    },
    "L12": {
     "v": "=J12+K12",
     "role": "sol-input"
    },
    "A13": {
     "v": "Jun"
    },
    "B13": {
     "v": 700
    },
    "C13": {
     "v": 480
    },
    "D13": {
     "v": null,
     "role": "input"
    },
    "I13": {
     "v": "Jun"
    },
    "J13": {
     "v": 700
    },
    "K13": {
     "v": 480
    },
    "L13": {
     "v": "=J13+K13",
     "role": "sol-input"
    },
    "I14": {
     "v": "D8: =B8+C8, fill down. Chart: see below (Insert > Line).",
     "role": "note"
    },
    "A16": {
     "v": "Chart ready? Type done here:",
     "role": "label"
    },
    "D16": {
     "v": null,
     "role": "input"
    },
    "I16": {
     "v": "Chart ready? Type done here:",
     "role": "label"
    },
    "L16": {
     "v": "done",
     "role": "sol-input"
    },
    "I36": {
     "v": "=IF(IF(ISNUMBER(D8),ABS(D8-L8)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D9),ABS(D9-L9)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D10),ABS(D10-L10)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D11),ABS(D11-L11)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D12),ABS(D12-L12)<0.001,FALSE),1,0)+IF(IF(ISNUMBER(D13),ABS(D13-L13)<0.001,FALSE),1,0)+IF(OR(LOWER(TRIM(D16))=\"done\",LOWER(TRIM(D16))=\"gotowe\"),1,0)"
    }
   },
   "counterRef": "I36",
   "nChecks": 7,
   "confirmRef": "D16",
   "solutionChart": {
    "title": "Total sales",
    "cats": "I8:I13",
    "vals": "L8:L13"
   }
  }
 ]
};
