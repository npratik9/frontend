import Swal from "sweetalert2";
import { toast } from "sonner"
import { FaTriangleExclamation } from "react-icons/fa6";

export const notifyError = ({title = "", description =""}: {title?: string, description?: string}) => {
  toast.error(
    <span className="text-red-700 text-lg font-semibold">
      {title}
    </span>,
    {
      description: (
        <span className="text-red-700">
          {description}
        </span>
      ),
      icon: <FaTriangleExclamation className="text-red-700 size-6" />,
    }
  );
}


export const notifySuccess = ({title ='', description='', action={label: '', onClick:()=>{}}}: {title?: string, description?: string, action?: {label: string, onClick: ()=>void}}) => {
  toast.success(
    <span className="text-green-700 text-lg font-semibold">
      {title}
    </span>,
    {
      description: (
        <span className="text-green-700">
          {description}
        </span>
      ),
      action: action,
    }
  );
}

// eslint-disable-next-line
export const ConfirmModal = (action: any, params: any) => {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then(async (result) => {
    if (result.isConfirmed) {
      // api call delete
      await action(params)
    }
  });
}