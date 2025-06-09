import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { DataGrid } from "@mui/x-data-grid";
// import { arEG as pickerEGEG } from "@mui/x-data-grid/locales";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';
import CssBaseline from '@mui/material/CssBaseline';
// import { arEG } from '@mui/material/locale';
// import { arEG } from '@mui/x-data-grid/locales';
import { arSD, enUS } from '@mui/x-data-grid/locales';
// import { arEG as pickersEGEG } from '@mui/x-date-pickers/locales';
// import { arSD as coreEGEG } from '@mui/material/locale';



const Order = () => {
  const { t, i18n } = useTranslation();

  const columns = [
    { field: "Id", headerName: t("inProgressIncoices.ID"), width: 80 },
    {
      field: "InvoiceId",
      headerName: t("inProgressIncoices.InvoiceID"),
      width: 120,
    },
    {
      field: "Date",
      headerName: t("inProgressIncoices.Date"),
      width: 120,
      valueFormatter: (params) => {
        new Date(params.Date).toLocaleDateString();
      },
    },
    {
      field: "Customer",
      headerName: t("inProgressIncoices.Customer"),
      width: 120,
    },
    {
      field: "CustomerId",
      headerName: t("inProgressIncoices.CustomerID"),
      width: 120,
    },
    {
      field: "CustomerSchemeID",
      headerName: t("inProgressIncoices.CustomerSchemeID"),
      width: 120,
    },
    {
      field: "CustomerSchemeIDValue",
      headerName: t("inProgressIncoices.CustomerSchemeIDValue"),
      width: 150,
    },
    {
      field: "CustomerTaxRegistration",
      headerName: t("inProgressIncoices.CustomerTaxRegistration"),
      width: 150,
    },
    {
      field: "CustomerType",
      headerName: t("inProgressIncoices.CustomerType"),
      width: 120,
    },
    {
      field: "CustomerPostalZone",
      headerName: t("inProgressIncoices.CustomerPostalZone"),
      width: 120,
    },
    {
      field: "CustomerCountrySubentity",
      headerName: t("inProgressIncoices.CustomerCountrySubentity"),
      width: 120,
    },
    {
      field: "CustomerPlotIdentification",
      headerName: t("inProgressIncoices.CustomerPlotIdentification"),
      width: 120,
    },
    { field: "ItemId", headerName: t("inProgressIncoices.ItemId"), width: 80 },
    {
      field: "ItemCode",
      headerName: t("inProgressIncoices.ItemCode"),
      width: 120,
    },
    {
      field: "ItemName",
      headerName: t("inProgressIncoices.ItemName"),
      width: 150,
    },
    {
      field: "ItemTaxType",
      headerName: t("inProgressIncoices.ItemTaxType"),
      width: 100,
    },
    {
      field: "ItemTaxPrec",
      headerName: t("inProgressIncoices.ItemTaxPrec"),
      width: 80,
    },
    {
      field: "ItemTaxReason",
      headerName: t("inProgressIncoices.ItemTaxReason"),
      width: 120,
    },
    {
      field: "ItemTaxReasonCode",
      headerName: t("inProgressIncoices.ItemTaxReasonCode"),
      width: 120,
    },
    { field: "Qty", headerName: t("inProgressIncoices.Qty"), width: 80 },
    {
      field: "UnitType",
      headerName: t("inProgressIncoices.UnitType"),
      width: 100,
    },
    { field: "Price", headerName: t("inProgressIncoices.Price"), width: 100 },
    {
      field: "Currency",
      headerName: t("inProgressIncoices.Currency"),
      width: 100,
    },
    {
      field: "TotalSalesInvoice",
      headerName: t("inProgressIncoices.TotalSalesInvoice"),
      width: 100,
    },
    {
      field: "TotalTax",
      headerName: t("inProgressIncoices.TotalTax"),
      width: 100,
    },
    {
      field: "DiscountAmount",
      headerName: t("inProgressIncoices.DiscountAmount"),
      width: 120,
    },
    {
      field: "DiscountPercent",
      headerName: t("inProgressIncoices.DiscountPercent"),
      width: 100,
    },
    {
      field: "ExtraInvoiceDiscount",
      headerName: t("inProgressIncoices.ExtraInvoiceDiscount"),
      width: 120,
    },
    {
      field: "InvoiceType",
      headerName: t("inProgressIncoices.InvoiceType"),
      width: 150,
      renderCell: ({ value }) => {
        const invoiceTypeMap = {
          // 0: "فاتورة بيع",
          // 1: "اشعار خصم",
          // 2: "اشعار اضافة",
          // 3: "ايصال بيع",
          // 4: "ايصال مرتجع بيع",
          // 5: "ايصال مرتجع بيع بدون مرجع",
          // 6: "فاتورة تصدير",
          // 7: "اشعار خصم تصدير",
          // 8: "اشعار اضافة تصدير",
          // 9: "ايصال اضافة",
          // 10: "غير معروف",
          0: "Standard Invoice",
          1: "Standard Credit Note",
          2: "Standard Debit Note",
          3: "Simplified Invoice",
          4: "Simplified Credit Note",
          9: "Simplified Credit Note",
        };
        return <span>{invoiceTypeMap[value] || "غير معروف"}</span>;
      },
    },
    {
      field: "POSSerialNumber",
      headerName: t("inProgressIncoices.POSSerialNumber"),
      width: 120,
    },
    {
      field: "PaymentMethod",
      headerName: t("inProgressIncoices.PaymentMethod"),
      width: 120,
    },
    {
      field: "ExchangeRate",
      headerName: t("inProgressIncoices.ExchangeRate"),
      width: 120,
    },
    {
      field: "BuildingNumber",
      headerName: t("inProgressIncoices.BuildingNumber"),
      width: 100,
    },
    { field: "Street", headerName: t("inProgressIncoices.Street"), width: 120 },
    { field: "City", headerName: t("inProgressIncoices.City"), width: 100 },
    {
      field: "Governate",
      headerName: t("inProgressIncoices.Governate"),
      width: 120,
    },
    {
      field: "CountryCode",
      headerName: t("inProgressIncoices.CountryCode"),
      width: 100,
    },
    {
      field: "Country",
      headerName: t("inProgressIncoices.Country"),
      width: 120,
    },
    {
      field: "RegistrationTaxFlag",
      headerName: t("inProgressIncoices.RegistrationTaxFlag"),
      width: 120,
    },
    {
      field: "PurchaseOrderReference",
      headerName: t("inProgressIncoices.PurchaseOrderReference"),
      width: 150,
    },
    {
      field: "SalesOrderReference",
      headerName: t("inProgressIncoices.SalesOrderReference"),
      width: 150,
    },
    {
      field: "InternalBranchId",
      headerName: t("inProgressIncoices.InternalBranchId"),
      width: 120,
    },
    {
      field: "UserCreatedId",
      headerName: t("inProgressIncoices.UserCreatedId"),
      width: 80,
    },
    {
      field: "WeightQuantity",
      headerName: t("inProgressIncoices.WeightQuantity"),
      width: 100,
    },
    {
      field: "WeightUnitType",
      headerName: t("inProgressIncoices.WeightUnitType"),
      width: 100,
    },
    { field: "T1", headerName: t("inProgressIncoices.T1"), width: 80 },
    {
      field: "TotalQ_P",
      headerName: t("inProgressIncoices.TotalQ_P"),
      width: 100,
    },
    {
      field: "TotalQ_P_Mins_Discount",
      headerName: t("inProgressIncoices.TotalQ_P_Mins_Discount"),
      width: 150,
    },
    {
      field: "ActualDeliveryDate",
      headerName: t("inProgressIncoices.ActualDeliveryDate"),
      width: 120,
      valueFormatter: (params) =>
        params.value !== "0001-01-01T00:00:00"
          ? new Date(params.value).toLocaleDateString()
          : "",
    },
    {
      field: "LatestDeliveryDate",
      headerName: t("inProgressIncoices.LatestDeliveryDate"),
      width: 120,
      valueFormatter: (params) =>
        params.value !== "0001-01-01T00:00:00"
          ? new Date(params.value).toLocaleDateString()
          : "",
    },
    {
      field: "RealDate",
      headerName: t("inProgressIncoices.RealDate"),
      width: 120,
      valueFormatter: (params) =>
        params.value !== "0001-01-01T00:00:00"
          ? new Date(params.value).toLocaleDateString()
          : "",
    },
    {
      field: "ReferenceDate",
      headerName: t("inProgressIncoices.ReferenceDate"),
      width: 120,
      valueFormatter: (params) =>
        params.value !== "0001-01-01T00:00:00"
          ? new Date(params.value).toLocaleDateString()
          : "",
    },
    { field: "UUID", headerName: t("inProgressIncoices.UUID"), width: 200 },
    {
      field: "PreviousUUId",
      headerName: t("inProgressIncoices.PreviousUUId"),
      width: 200,
    },
    {
      field: "ReferenceOldUUID",
      headerName: t("inProgressIncoices.ReferenceOldUUID"),
      width: 200,
    },
    { field: "PubURL", headerName: t("inProgressIncoices.PubURL"), width: 150 },
    { field: "sent", headerName: t("inProgressIncoices.sent"), width: 80 },
    {
      field: "RowStatus",
      headerName: t("inProgressIncoices.Status"),
      width: 150,
      renderCell: (params) => {
        const statusMap = {
          0: { text: "No Action", color: "gray" },
          1: { text: "Valid", color: "green" },
          2: { text: "Valid with warnings", color: "orange" },
          3: { text: "InValid", color: "red" },
        };
        const status = statusMap[params.value] || {
          text: "Unknown",
          color: "black",
        };
        return (
          <Typography style={{ color: status.color }}>{status.text}</Typography>
        );
      },
    },
    {
      field: "Errors",
      headerName: t("inProgressIncoices.Errors"),
      width: 300,
      renderCell: (params) => (
        <div>
          {params.value?.split(".,").map((error, i) => (
            <Typography key={i} color="error" style={{ fontSize: "0.75rem" }}>
              {error.trim()}
            </Typography>
          ))}
        </div>
      ),
    },
    {
      field: "actions",
      headerName: t("inProgressIncoices.actions"),
      width: 200,
      renderCell: (params) => (
        <div style={{ display: "flex", gap: "8px" }}>
          <Button
            variant="contained"
            size="small"
            // startIcon={<EditIcon />}
            // onClick={() => navigate(`/invoice/${params.row.Id}`)}
            style={{ backgroundColor: "#3f6ab3" }}
          >
            Edit
          </Button>
          {/* <Button
            variant="contained"
            size="small"
            startIcon={<PrintIcon />}
            onClick={async () => {
              const tokenConfig = await ValidateToken();
              try {
                const res = await axios.get(
                  `${
                    BaseUrl
                  }/Orders/generate-zatca-pdf`,
                  { params: { id: params.row.Id }, ...tokenConfig }
                );
                window.open(res.data, "_blank");
              } catch (error) {
                handleError(error, navigate);
              }
            }}
            style={{ backgroundColor: "#3f6ab3" }}
          >
            Print
          </Button> */}
        </div>
      ),
    },
  ];

  const fakeOrders = [
    {
      id: 1,
      Id: 1,
      InvoiceId: "INV-1000",
      Date: new Date().toISOString(),
      Customer: "Customer 1",
      CustomerId: "CUST-1",
      CustomerSchemeID: "SCH-1",
      CustomerSchemeIDValue: "Value-1",
      CustomerTaxRegistration: "TAX-1",
      CustomerType: "Business",
      CustomerPostalZone: "12345",
      CustomerCountrySubentity: "Cairo",
      CustomerPlotIdentification: "Plot-1",
      ItemId: 100,
      ItemCode: "CODE-100",
      ItemName: "Item Name 1",
      ItemTaxType: "VAT",
      ItemTaxPrec: 15,
      ItemTaxReason: "Standard",
      ItemTaxReasonCode: "01",
      Qty: 10,
      UnitType: "pcs",
      Price: 100,
      Currency: "EGP",
      TotalSalesInvoice: 150,
      TotalTax: 22.5,
      DiscountAmount: 5,
      DiscountPercent: 5,
      ExtraInvoiceDiscount: 0,
      InvoiceType: 0,
      POSSerialNumber: "POS-0",
      PaymentMethod: "Cash",
      ExchangeRate: 1,
      BuildingNumber: "10",
      Street: "Street 1",
      City: "Cairo",
      Governate: "Cairo",
      CountryCode: "EG",
      Country: "Egypt",
      RegistrationTaxFlag: true,
      PurchaseOrderReference: "PO-0",
      SalesOrderReference: "SO-0",
      InternalBranchId: 0,
      UserCreatedId: 0,
      WeightQuantity: 2.5,
      WeightUnitType: "kg",
      T1: "T1-0",
      TotalQ_P: 120,
      TotalQ_P_Mins_Discount: 115,
      ActualDeliveryDate: new Date().toISOString(),
      LatestDeliveryDate: new Date().toISOString(),
      RealDate: new Date().toISOString(),
      ReferenceDate: new Date().toISOString(),
      UUID: "UUID-0",
      PreviousUUId: "PREV-UUID-0",
      ReferenceOldUUID: "OLD-UUID-0",
      PubURL: "https://example.com/invoice/0",
      sent: true,
      RowStatus: 0,
      Errors: "Missing field.,Invalid tax.",
    },
    {
      id: 2,
      Id: 2,
      InvoiceId: "INV-1001",
      Date: new Date().toISOString(),
      Customer: "Customer 2",
      CustomerId: "CUST-2",
      CustomerSchemeID: "SCH-2",
      CustomerSchemeIDValue: "Value-2",
      CustomerTaxRegistration: "TAX-2",
      CustomerType: "Business",
      CustomerPostalZone: "12345",
      CustomerCountrySubentity: "Cairo",
      CustomerPlotIdentification: "Plot-2",
      ItemId: 101,
      ItemCode: "CODE-101",
      ItemName: "Item Name 2",
      ItemTaxType: "VAT",
      ItemTaxPrec: 15,
      ItemTaxReason: "Standard",
      ItemTaxReasonCode: "01",
      Qty: 11,
      UnitType: "pcs",
      Price: 105,
      Currency: "EGP",
      TotalSalesInvoice: 160,
      TotalTax: 23.5,
      DiscountAmount: 5,
      DiscountPercent: 5,
      ExtraInvoiceDiscount: 0,
      InvoiceType: 1,
      POSSerialNumber: "POS-1",
      PaymentMethod: "Cash",
      ExchangeRate: 1,
      BuildingNumber: "11",
      Street: "Street 2",
      City: "Cairo",
      Governate: "Cairo",
      CountryCode: "EG",
      Country: "Egypt",
      RegistrationTaxFlag: true,
      PurchaseOrderReference: "PO-1",
      SalesOrderReference: "SO-1",
      InternalBranchId: 1,
      UserCreatedId: 1,
      WeightQuantity: 2.5,
      WeightUnitType: "kg",
      T1: "T1-1",
      TotalQ_P: 120,
      TotalQ_P_Mins_Discount: 115,
      ActualDeliveryDate: new Date().toISOString(),
      LatestDeliveryDate: new Date().toISOString(),
      RealDate: new Date().toISOString(),
      ReferenceDate: new Date().toISOString(),
      UUID: "UUID-1",
      PreviousUUId: "PREV-UUID-1",
      ReferenceOldUUID: "OLD-UUID-1",
      PubURL: "https://example.com/invoice/1",
      sent: true,
      RowStatus: 1,
      Errors: "",
    },
    // ... repeat for 8 more objects with unique values
  ];

  const [selectedOrders, setSelectedOrders] = useState([]);

  console.log(selectedOrders);

  //   console.log(fakeOrders[1].Id.toString());

    const cacheRtl = createCache({
    key: 'muirtl',
    stylisPlugins: i18n.language === 'ar' && [rtlPlugin],
  });
  
  // const theme = createTheme({
  //   direction: enabled ? 'rtl' : 'ltr',
  // });
  
  const theme = createTheme(
    {
      palette: {
        primary: { main: '#1976d2' },
      },
      direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
    },
    arSD, 
    // pickersEGEG,
    // coreEGEG
  );

  return (
    <>
      {selectedOrders.length > 0 && (
        <Button
          variant="contained"
          //   startIcon={<SendIcon />}
          //   onClick={handleSaveSelected}
          style={{
            backgroundColor: "#3f6ab3",
            color: "white",
            marginBottom: "1rem",
            marginLeft: "5rem",
          }}
        >
          Save Selected ({selectedOrders.length})
        </Button>
      )}

      <div
        dir={i18n.language === "ar" ? "rtl" : "ltr"}
        className="p-6"
        style={{ height: 600, width: "100%" }}
      >
        <CacheProvider value={cacheRtl}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <DataGrid
              rows={[]}
              columns={columns}
              pageSize={10}
              getRowId={(row) => row.id}
              rowsPerPageOptions={[10, 25, 50]}
              localeText={i18n.language === "ar" && arSD.components.MuiDataGrid.defaultProps.localeText || enUS.components.MuiDataGrid.defaultProps.localeText}
            //   localeText={arEG.components.MuiDataGrid.defaultProps.localeText}
              checkboxSelection
              disableSelectionOnClick={false}
              onRowSelectionModelChange={(ids) => {
                const idArray = Array.isArray(ids) ? ids : Array.from(ids.ids);
                const selected = idArray.map((id) =>
                  fakeOrders.find(
                    (order) => order.Id.toString() === id.toString()
                  )
                );
                setSelectedOrders(selected.filter(Boolean));
              }}
              // onRowSelectionModelChange={(ids) => {
              //   console.log("here");
              //   const selected = ids.map((id) =>
              //     orders.find((order) => order.id.toString() === id.toString())
              //   );
              //   setSelectedOrders(selected.filter(Boolean));
              // }}
              sx={{
                "& .MuiDataGrid-columnHeader": {
                  backgroundColor: "#3f6ab3",
                  color: "white",
                  fontSize: "1rem",
                },
                "& .MuiDataGrid-cell": {
                  borderBottom: "1px solid #e5e7eb",
                },
                "& .MuiDataGrid-row:hover": {
                  backgroundColor: "#dbeafe",
                },
                "& .text-green-600": {
                  color: "#16a34a",
                },
                "& .text-yellow-600": {
                  color: "#ca8a04",
                },
                "& .text-blue-600": {
                  color: "#2563eb",
                },
              }}
            />
          </ThemeProvider>
        </CacheProvider>
      </div>
    </>
  );
};

export default Order;
