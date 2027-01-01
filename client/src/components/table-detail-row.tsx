import { TableCell, TableRow } from "./ui/table";

export default function TableDetailRow({ title, children }: { title?: string, children: React.ReactNode }) {
  return (
    <TableRow >
      {title && <TableCell className="text-muted-foreground text-wrap">{title}</TableCell>}
      <TableCell className="text-right" colSpan={title ? 1 : 2} >
        {children}
      </TableCell>
    </TableRow>
  )
}