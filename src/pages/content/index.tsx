import { useState } from "react";
import { Main } from "@/components/main";
import { ButtonContentActions } from "./components/ButtonContentActions";
import { TableCard } from "@/components/table/TableCard";
import { contentColumns as columns } from "./components/ContentColumns";
import { tasks } from "./data/tasks";

const Content = () => {
  const [open, setOpen] = useState(false);
  console.log("open", open);

  return (
    <div>
      <Main>
        <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Tasks</h2>
            <p className="text-muted-foreground">Here&apos;s a list of your tasks for this month!</p>
          </div>
          <ButtonContentActions setOpen={setOpen} />
        </div>
        <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12">
          <TableCard columns={columns} data={tasks} />
        </div>
      </Main>
    </div>
  );
};

export default Content;
