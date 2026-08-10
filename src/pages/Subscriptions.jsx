import { useEffect } from "react";
import {useDispatch, useSelector,} from "react-redux";
import {Link,} from "react-router-dom";
import {fetchSubscriptions,} from "../features/subscription/subscriptionSlice";


function Subscriptions() {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const {channels, loading, error, } = useSelector((state) => state.subscription);


  useEffect(() => {
    if (user?._id) {
      dispatch(
        fetchSubscriptions(user._id)
      );
    }
  }, [dispatch, user?._id]);


  if (loading) {
    return (
      <div className="p-6">
        Loading subscriptions...
      </div>
    );
  }


  if (error) {
    return (
      <div className="p-6 text-red-400">
        {error}
      </div>
    );
  }


  if (channels.length === 0) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">
          Subscriptions
        </h1>

        <p className="mt-4 text-zinc-400">
          You are not subscribed to anyone yet.
        </p>
      </div>
    );
  }


  return (
    <div className="p-6">

      <h1 className="mb-6 text-2xl font-bold">
        Subscriptions
      </h1>


      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {channels.map((channel) => (

          <Link
            key={channel._id}
            to={`/c/${channel.username}`}
            className="flex items-center gap-4 rounded-xl border border-zinc-800 p-4 transition hover:bg-zinc-900"
          >

            <img
              src={channel.avatar}
              alt={channel.username}
              className="h-14 w-14 rounded-full object-cover"
            />


            <div className="min-w-0">

              <h2 className="truncate font-semibold">
                {channel.fullName}
              </h2>

              <p className="truncate text-sm text-zinc-400">
                @{channel.username}
              </p>

            </div>

          </Link>

        ))}

      </div>

    </div>
  );
}

export default Subscriptions;