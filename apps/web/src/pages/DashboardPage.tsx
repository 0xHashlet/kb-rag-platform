import { Alert, Card, Col, Row, Statistic, Table, Typography } from "antd";

const riskRows = [
  { key: "1", item: "无引用回答", count: 0, owner: "问答编排" },
  { key: "2", item: "索引失败任务", count: 2, owner: "Ingestion" },
  { key: "3", item: "权限变更待复核", count: 3, owner: "Admin" }
];

export function DashboardPage() {
  return (
    <div className="page-stack">
      <Typography.Title level={3}>Dashboard</Typography.Title>
      <Alert message="当前为第一阶段 mock 控制台，重点展示企业级系统需要持续观察的指标。" type="info" showIcon />
      <Row gutter={16}>
        <Col span={6}><Card><Statistic title="知识库" value={4} /></Card></Col>
        <Col span={6}><Card><Statistic title="文档" value={128} /></Card></Col>
        <Col span={6}><Card><Statistic title="今日问答" value={342} /></Card></Col>
        <Col span={6}><Card><Statistic title="本月成本" value={128.6} prefix="¥" precision={2} /></Card></Col>
      </Row>
      <Card title="治理风险">
        <Table
          pagination={false}
          dataSource={riskRows}
          columns={[
            { title: "风险项", dataIndex: "item" },
            { title: "数量", dataIndex: "count" },
            { title: "责任模块", dataIndex: "owner" }
          ]}
        />
      </Card>
    </div>
  );
}
