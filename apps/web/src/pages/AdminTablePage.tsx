import { Card, Space, Table, Typography } from "antd";
import type { AdminPageConfig } from "./adminPageConfig";

export function AdminTablePage({ config }: { config: AdminPageConfig }) {
  return (
    <Space direction="vertical" size={16} className="page-stack">
      <div>
        <Typography.Title level={3}>{config.title}</Typography.Title>
        <Typography.Text type="secondary">{config.description}</Typography.Text>
      </div>
      <Card>
        <Table columns={config.columns} dataSource={config.data} pagination={false} />
      </Card>
    </Space>
  );
}
