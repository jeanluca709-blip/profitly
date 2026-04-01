import { Trash2 } from "lucide-react";

import { deleteTransactionAction } from "@/app/actions";
import { Button } from "@/components/ui/button";

export function DeleteTransactionForm({ id }: { id: string }) {
  const action = deleteTransactionAction.bind(null, id);

  return (
    <form action={action}>
      <Button type="submit" variant="ghost" size="sm">
        <Trash2 className="h-4 w-4" />
        Delete
      </Button>
    </form>
  );
}
