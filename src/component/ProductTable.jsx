import { Button, Table } from "@heroui/react";
import AlertDiolog from "./AlertDiolog";
import Link from "next/link";

export function ProductTable({ products }) {
  return (
    <Table className="max-w-7xl mx-auto">
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="min-w-[600px]">
          <Table.Header>
            <Table.Column isRowHeader>Products Name</Table.Column>
            <Table.Column>Price</Table.Column>
            <Table.Column>Stock</Table.Column>
            <Table.Column>Action</Table.Column>
          </Table.Header>
          <Table.Body>
            {products.map((product) => (
              <Table.Row key={product._id}>
                <Table.Cell>{product.name}</Table.Cell>
                <Table.Cell>$ {product.price}</Table.Cell>
                <Table.Cell>{product.stock}</Table.Cell>
                <Table.Cell>
                  <div className="flex gap-1.5">
                    <Link href={`/products/${product._id}/edit`}><Button>Edit</Button></Link>
                    <AlertDiolog productId={product._id}></AlertDiolog>
                  </div>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}
