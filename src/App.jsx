import React from "react";
import Swal from "sweetalert2";

function DeleteWithReasonButton() {
  const handleDelete = () => {
    Swal.fire({
      title: "Delete item?",
      text: "Please tell us why you are deleting this item.",
      input: "textarea",
      inputPlaceholder: "Enter your reason here...",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      inputValidator: (value) => {
        if (!value) {
          return "A reason is required.";
        }
      },
    }).then((result) => {
      if (result.isConfirmed) {
        console.log("Delete reason:", result.value);

        Swal.fire({
          icon: "success",
          title: "Deleted",
          text: "The item was deleted successfully.",
        });
      }
    });
  };

  return <button onClick={handleDelete}>Delete Item</button>;
}

export default DeleteWithReasonButton;
