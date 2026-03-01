import { createContext, useContext, useState, useEffect } from "react";

const FavouriteContext = createContext<any>(null);

export const FavouriteProvider = ({ children }: any) => {
  const [favourites, setFavourites] = useState<any[]>(() => {
    const saved = localStorage.getItem("favourites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "favourites",
      JSON.stringify(favourites)
    );
  }, [favourites]);

  const toggleFavourite = (product: any) => {
    const exists = favourites.find(
      (item) => item._id === product._id
    );

    if (exists) {
      setFavourites(
        favourites.filter((item) => item._id !== product._id)
      );
    } else {
      setFavourites([...favourites, product]);
    }
  };

  return (
    <FavouriteContext.Provider
      value={{ favourites, toggleFavourite }}
    >
      {children}
    </FavouriteContext.Provider>
  );
};

export const useFavourites = () => {
  return useContext(FavouriteContext);
};