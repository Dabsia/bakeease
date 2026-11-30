import { useQuery } from '@tanstack/react-query';
import { API_URL } from '../../lib/api';
import { formatDate } from '../../utils';
import { useLanguage } from '../../context/LanguageContext';


const ShippingDate = () => {
  const { t } = useLanguage();
     const {
        data: response,
      } = useQuery({
        queryKey: ["date"],
        queryFn: async () => {
          const res = await fetch(`${API_URL}/date`);
          if (!res.ok) {
            throw new Error("Failed to fetch date");
          }
          return res.json();
        },
      });
    
      const date = response?.data || {};
      localStorage.setItem("shippingDate", date.deliveryDate);
  return (
     <div className = 'bg-[#C56E33] fixed z-50 w-full py-2 flex items-center justify-center' >
          <p className="font-bold text-white" >{t("shipping.nextShippingDate")} { date.deliveryDate ? formatDate(date?.deliveryDate) : ''}</p>
        </div>
  )
}

export default ShippingDate