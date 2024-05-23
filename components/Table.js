import { Table } from "antd";

export default function TabularDataContainer({ columns, dataSource }) {
  return <Table columns={columns} dataSource={dataSource} />;
}
