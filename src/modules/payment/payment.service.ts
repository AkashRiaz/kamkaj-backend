import { Order, User } from "../../../generated/prisma/client";
import config from "../../config";
import axios from "axios";

const createPayment = async (order: Order, user: User) => {
  const tranId = `ORDER_${order.id}_${Date.now()}`;
  const paymentData = {
    store_id: config.ssl_commerz_store_id,
    store_passwd: config.ssl_commerz_store_password,
    total_amount: order.totalPrice,
    currency: "BDT",
    tran_id: tranId,
    // success_url: "http://yoursite.com/success.php",
    // fail_url: "http://yoursite.com/fail.php",
    // cancel_url: "http://yoursite.com/cancel.php",
    cus_name: user.name,
    cus_email: user.email,
    cus_add1: "n/a",
    cus_add2: "n/a",
    cus_city: "N/A",
    cus_state: "N/A",
    cus_postcode: 1000,
    cus_country: "Bangladesh",
    cus_phone: "01711111111",
    cus_fax: "01711111111",
    // ship_name: "Customer Name",
    // ship_add1: "n/a",
    // ship_add2: "n/a",
    // ship_city: "N/A",
    // ship_state: "N/A",
    // ship_postcode: 1000,
    // ship_country: "Bangladesh",
    // multi_card_name: "mastercard,visacard,amexcard",
    // value_a: "ref001_A",
    // value_b: "ref002_B",
    // value_c: "ref003_C",
    // value_d: "ref004_D",
  };

  const response = await axios.post(
    "https://sandbox.sslcommerz.com/gwprocess/v4/api.php",
    paymentData,
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded ",
      },
    },
  );
  const data = await response.data;
  console.log("SSLCommerz Response:", data);
  return data;
};
