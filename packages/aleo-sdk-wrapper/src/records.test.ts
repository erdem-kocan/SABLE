import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateTotalPayroll,
  getActiveEmployeeCount,
  getTreasuryBalance,
  type EmployeeData,
} from "./records";

const employees: EmployeeData[] = [
  {
    id: "employee-1",
    firstName: "Ada",
    lastName: "Lovelace",
    walletAddress: "aleo1test1",
    email: "ada@example.test",
    position: "Engineer",
    department: "Research",
    salary: 12_500,
    hireDate: "2026-01-01",
    isActive: true,
  },
  {
    id: "employee-2",
    firstName: "Grace",
    lastName: "Hopper",
    walletAddress: "aleo1test2",
    email: "grace@example.test",
    position: "Engineer",
    department: "Research",
    salary: 15_000,
    hireDate: "2026-01-01",
    isActive: false,
  },
  {
    id: "employee-3",
    firstName: "Katherine",
    lastName: "Johnson",
    walletAddress: "aleo1test3",
    email: "katherine@example.test",
    position: "Analyst",
    department: "Finance",
    salary: 13_750,
    hireDate: "2026-01-01",
    isActive: true,
  },
];

test("calculateTotalPayroll includes only active employees", () => {
  assert.equal(calculateTotalPayroll(employees), 26_250n);
});

test("getActiveEmployeeCount ignores inactive employees", () => {
  assert.equal(getActiveEmployeeCount(employees), 2);
});

test("getTreasuryBalance returns the cached private-record balance", () => {
  assert.equal(
    getTreasuryBalance({ owner: "admin", balance: 42_000n, recordString: "record" }),
    42_000n,
  );
});
