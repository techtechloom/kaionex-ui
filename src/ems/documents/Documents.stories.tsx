import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DocumentsBanner } from "./DocumentsBanner";
import { FileLibraryToolbar, DATE_RANGE_OPTIONS, FILE_TYPE_OPTIONS } from "./FileLibraryToolbar";
import { FilePicker } from "./FilePicker";
import { FilePreview } from "./FilePreview";
import { FolderNameModal } from "./FolderNameModal";
import { LibraryFolderItem } from "./LibraryFolderItem";

const meta = {
  title: "EMS/Documents",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const BannerAndToolbar: Story = {
  render: function Render() {
    const [query, setQuery] = useState("");
    const [sort, setSort] = useState("newest");
    const [fileType, setFileType] = useState("all");
    const [dateRange, setDateRange] = useState("all");
    const [view, setView] = useState<"grid" | "list">("grid");
    return (
      <div className="mx-auto max-w-5xl space-y-4 bg-kx-canvas p-4">
        <DocumentsBanner
          title="Company Wiki"
          query={query}
          onQueryChange={setQuery}
          sort={sort}
          onSortChange={setSort}
          sortOptions={[
            { value: "newest", label: "Newest" },
            { value: "oldest", label: "Oldest" },
            { value: "name", label: "Name" },
          ]}
          chips={[
            { label: "Folders", value: "12" },
            { label: "Files", value: "84" },
          ]}
          onUpload={() => undefined}
        />
        <FileLibraryToolbar
          fileType={fileType}
          fileTypeOptions={FILE_TYPE_OPTIONS}
          onFileTypeChange={setFileType}
          dateRange={dateRange}
          dateRangeOptions={DATE_RANGE_OPTIONS}
          onDateRangeChange={setDateRange}
          view={view}
          onViewChange={setView}
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <LibraryFolderItem name="Onboarding" meta="8 items · Updated Jan 4" variant="grid" />
          <LibraryFolderItem name="Policies" meta="14 items · Updated Dec 12" variant="grid" />
        </div>
      </div>
    );
  },
};

export const FilePickerAndPreview: Story = {
  render: function Render() {
    const [file, setFile] = useState<File | null>(null);
    return (
      <div className="mx-auto max-w-xl space-y-6 bg-kx-canvas p-4">
        <FilePicker file={file} onChange={(f) => setFile(Array.isArray(f) ? f[0] ?? null : f)} onClear={() => setFile(null)} />
        <FilePreview
          name="sample-handbook.pdf"
          mime="application/pdf"
          previewUrl="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        />
      </div>
    );
  },
};

export const FolderModal: Story = {
  parameters: { layout: "fullscreen" },
  render: function Render() {
    const [open, setOpen] = useState(true);
    return (
      <FolderNameModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={() => setOpen(false)}
        folders={[{ value: "onboarding", label: "Onboarding" }]}
      />
    );
  },
};