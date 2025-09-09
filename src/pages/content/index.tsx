import { useState, useCallback } from "react";
import { Main } from "@/components/main";
import { ButtonContentActions } from "./components/ButtonContentActions";
import { TableCard } from "@/components/table/TableCard";
import { contentColumns as columns } from "./components/ContentColumns";

import { tasks } from "./data/tasks";
import { statuses, priorities } from "./data/data";
import { ContentAdd } from "./components/ContentAdd";
import { ContentUpdate } from "./components/ContentUpdate";

export type ModalContentType = "create" | "update" | "import" | "none" | "delete";

const Content = () => {
  const [activeModal, setActiveModal] = useState<ModalContentType>("none");

  const handleOpenModal = useCallback((modalContentType: ModalContentType) => {
    setActiveModal(modalContentType);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveModal("none");
  }, []);

  return (
    <>
      <div>
        <Main>
          <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Content</h2>
              <p className="text-muted-foreground">Here&apos;s a list of content</p>
            </div>
            <ButtonContentActions onOpenModal={handleOpenModal} />
          </div>
          <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12">
            <TableCard
              columns={columns}
              data={tasks}
              filterOptions={[
                {
                  columnId: "status",
                  title: "Status",
                  options: statuses,
                },
                {
                  columnId: "priority",
                  title: "Priority",
                  options: priorities,
                },
              ]}
              enableRowSelection={true}
            />
          </div>
        </Main>
      </div>
      {activeModal === "create" && <ContentAdd open={true} onOpenChange={handleCloseModal} />}
      {activeModal === "update" && <ContentUpdate open={true} onOpenChange={handleCloseModal} currentRow={tasks[0]} />}
    </>
  );
};

export default Content;
