import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CredentialsVault } from "./CredentialsVault";
import type { VaultLoginItem } from "./types";
import { VaultValue } from "./VaultValue";
import { PasswordGenerator } from "./PasswordGenerator";

const meta = {
  title: "EMS/Credentials",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const SAMPLE_ITEMS: VaultLoginItem[] = [
  {
    accountId: "1",
    accountName: "GitHub — Engineering",
    loginId: "eng-bot",
    url: "https://github.com/kaionex",
    clientName: "KAIONEX",
    folder: "github",
    description: "Shared deploy key vault entry.",
  },
  {
    accountId: "2",
    accountName: "Stripe Dashboard",
    username: "billing@company.com",
    url: "https://dashboard.stripe.com",
    folder: "stripe",
  },
];

export const VaultValueField: Story = {
  render: () => (
    <div className="mx-auto max-w-md overflow-hidden rounded-kx-lg border border-kx-border bg-kx-canvas p-4">
      <VaultValue label="Password" value="hunter42-rotate-weekly" secret />
      <VaultValue label="Username" value="billing@company.com" />
    </div>
  ),
};

export const PasswordGeneratorPanel: Story = {
  render: () => (
    <div className="mx-auto max-w-md bg-kx-canvas p-4">
      <PasswordGenerator onUse={() => undefined} />
    </div>
  ),
};

export const VaultShell: Story = {
  render: function Render() {
    const [search, setSearch] = useState("");
    const [folder, setFolder] = useState("all");
    const [selectedId, setSelectedId] = useState<string | null>("1");
    const filtered = useMemo(() => {
      const q = search.trim().toLowerCase();
      return SAMPLE_ITEMS.filter((item) => {
        if (folder === "unfiled" && item.folder) return false;
        if (folder.startsWith("folder:") && item.folder !== folder.slice(7)) return false;
        if (!q) return true;
        return [item.accountName, item.loginId, item.username, item.url]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(q);
      });
    }, [search, folder]);

    return (
      <div className="mx-auto max-w-5xl bg-kx-canvas p-4">
        <CredentialsVault
          items={SAMPLE_ITEMS}
          filteredItems={filtered}
          selectedId={selectedId}
          onSelectItem={setSelectedId}
          search={search}
          onSearchChange={setSearch}
          folder={folder}
          onFolderChange={setFolder}
          folderOptions={[
            { value: "github", label: "GitHub", count: 1 },
            { value: "stripe", label: "Stripe", count: 1 },
          ]}
          listTitle="All logins"
          onAdd={() => undefined}
          onClearFilters={() => {
            setSearch("");
            setFolder("all");
          }}
          renderDetailFields={(item) => (
            <>
              <VaultValue label="Username" value={item.loginId || item.username} empty="Not set" />
              <VaultValue label="Password" value="demo-secret-value" secret />
            </>
          )}
        />
      </div>
    );
  },
};