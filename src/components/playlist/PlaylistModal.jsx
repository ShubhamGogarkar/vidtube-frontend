import { useState } from "react";

function PlaylistModal({onClose, onSubmit, submitting,}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    const trimmedName = name.trim();
    const trimmedDescription = description.trim();

    if ( trimmedName.length < 3 || trimmedName.length > 50) {
      nextErrors.name = "Name must be between 3 and 50 characters.";
    }


    if (trimmedDescription.length < 3 || trimmedDescription.length > 200 ) {
      nextErrors.description = "Description must be between 3 and 200 characters.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }


    await onSubmit({
      name: trimmedName,
      description: trimmedDescription,
    });
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6">

        <div className="mb-6 flex items-center justify-between">

          <h2 className="text-xl font-bold">
            Create Playlist
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-zinc-400 hover:text-white"
          >
            ✕
          </button>

        </div>


        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <label className="mb-2 block text-sm">
              Name
            </label>

            <input
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 outline-none focus:border-white"
            />

            {errors.name && (
              <p className="mt-2 text-sm text-red-400">
                {errors.name}
              </p>
            )}

          </div>


          <div>

            <label className="mb-2 block text-sm">
              Description
            </label>

            <textarea
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value
                )
              }
              rows="4"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 outline-none focus:border-white"
            />

            {errors.description && (
              <p className="mt-2 text-sm text-red-400">
                {errors.description}
              </p>
            )}

          </div>


          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 hover:bg-zinc-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-white px-5 py-2 font-medium text-black disabled:opacity-50"
            >
              {submitting
                ? "Creating..."
                : "Create"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}


export default PlaylistModal;