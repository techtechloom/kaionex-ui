import type { Meta, StoryObj } from "@storybook/react";
import { DataTable, type DataTableColumn } from "./DataTable";
import { StatusChip } from "../StatusChip";

type Row = {
  id: string;
  name: string;
  product: string;
  status: "success" | "warning" | "progress";
  amount: number;
};

const data: Row[] = Array.from({ length: 23 }, (_, i) => ({
  id: `INV-${1000 + i}`,
  name: `Customer ${i + 1}`,
  product: ["EMS", "FMS", "POS"][i % 3],
  status: (["success", "warning", "progress"] as const)[i % 3],
  amount: 1200 + i * 37,
}));

const columns: DataTableColumn<Row>[] = [
  {
    id: "id",
    header: "Invoice",
    sortable: true,
    sortValue: (r) => r.id,
    cell: (r) => <span className="font-mono text-xs">{r.id}</span>,
  },
  {
    id: "name",
    header: "Customer",
    sortable: true,
    sortValue: (r) => r.name,
    cell: (r) => r.name,
  },
  { id: "product", header: "Product", cell: (r) => r.product },
  {
    id: "status",
    header: "Status",
    cell: (r) => (
      <StatusChip
        tone={r.status}
        label={r.status === "progress" ? "In progress" : r.status}
      />
    ),
  },
  {
    id: "amount",
    header: "Amount",
    align: "right",
    sortable: true,
    sortValue: (r) => r.amount,
    cell: (r) => `$${r.amount.toLocaleString()}`,
  },
];

const meta = {
  title: "Components/DataTable",
  component: DataTable,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof DataTable<Row>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    columns,
    data,
    searchable: true,
    pageSize: 8,
    getRowId: (r) => r.id,
  },
};

export const Loading: Story = {
  args: {
    columns,
    data: [],
    loading: true,
    skeletonRows: 6,
  },
};
