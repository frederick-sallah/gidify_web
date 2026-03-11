import { useState, useEffect } from "react";
import DashboardLayout from "../../../Layouts/Authenticated/DashboardLayout";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import {
  getUsers,
  activateUser,
  suspendUser,
} from "../../../../services/dashboard/users";
import StatusComponent from "../../../../components/StatusComponent";
//import { useDispatch } from "react-redux";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import UserIcon from "../../../../components/Icons/User";
import CustomDialog from "../../../../components/CustomDialog";
import { Alert, Snackbar } from "@mui/material";
import { format } from "date-fns";

const UsersPage: React.FC = () => {
  const [openDialog, setOpenDialog] = useState<any>(false);
  const [users, setUsers] = useState<any>([]);
  const [user, setUser] = useState<any>("");
  const [snackbarOpen, setSnackbarOpen] = useState<any>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<any>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<any>("success"); // 'success', 'error', 'info', 'warning'
  const [error, setError] = useState<string | null>(null);
  //const dispatch = useDispatch();

  const getUsersList = async () => {
    try {
      const response = await getUsers();
      //dispatch(setProfileInfo(response.data));
      console.log(response);
      setUsers(response.data);
    } catch (err: any) {
      console.log(err);
    }
  };

  /* Get users */
  useEffect(() => {
    getUsersList();
  }, []);

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setUser("");
    setOpenDialog(false);
  };

  function ActionsMenu({ row }: any) {
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: any) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setAnchorEl(null);
    };

    const handleMoreDetails = () => {
      // Handle view action for the row
      console.log(row);
      setUser(row);
      handleOpenDialog();
    };

    return (
      <>
        <IconButton
          aria-label="more"
          aria-controls={open ? "actions-menu" : undefined}
          aria-expanded={open ? "true" : undefined}
          aria-haspopup="true"
          onClick={handleClick}
        >
          <MoreVertIcon />
        </IconButton>
        <Menu
          id="actions-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <MenuItem onClick={handleMoreDetails}>
            <UserIcon width={16} height={16} color="#000" />
            <span>View user</span>
          </MenuItem>
        </Menu>
      </>
    );
  }

  const columns: GridColDef<[number]>[] = [
    {
      field: "id",
      headerName: "ID",
      minWidth: 250,
      flex: 1,
    },
    {
      field: "userName",
      headerName: "User Name",
      minWidth: 220,
      flex: 1,
      renderCell: (params: any) => (
        <div className="user">
          {params.row.personalUserInfo?.userSelfieImage === "---" ||
          params.row.personalUserInfo?.userSelfieImage === undefined ||
          params.row.personalUserInfo?.userSelfieImage === null ? (
            <div className="user-icon">
              <UserIcon width={16} height={16} color="#000" />
            </div>
          ) : (
            <img
              src={params.row.personalUserInfo?.userSelfieImage}
              alt={params.row.firstname + " " + params.row.lastname}
            />
          )}
          <ul>
            <li>
              {params.row.firstname} {params.row.lastname}
            </li>
          </ul>
        </div>
      ),
    },
    {
      field: "email",
      headerName: "Email Address",
      minWidth: 200,
      flex: 1,
      renderCell: (params: any) => {
        const value = params.row.email;
        return value === null || value === undefined || value === ""
          ? "-"
          : value;
      },
    },
    {
      field: "phonenumber",
      headerName: "Phone Number",
      minWidth: 150,
      flex: 1,
      renderCell: (params: any) => {
        const value = params.row.phonenumber;
        return value === null || value === undefined || value === ""
          ? "-"
          : value;
      },
    },
    {
      field: "country",
      headerName: "Country",
      minWidth: 150,
      flex: 1,
      renderCell: (params: any) => {
        // Check if value is null, undefined, or empty string
        const value = params.row.country;
        return value === null || value === undefined || value === ""
          ? "-"
          : value;
      },
    },
    {
      field: "status",
      headerName: "Status",
      minWidth: 150,
      maxWidth: 150,
      flex: 1,
      renderCell: (params: any) => (
        <StatusComponent statusText={params.row.status} />
      ),
    },
    {
      field: "actions",
      type: "actions",
      headerName: "Actions",
      cellClassName: "actions",
      minWidth: 120,
      maxWidth: 120,
      flex: 1,
      renderCell: (params: any) => <ActionsMenu row={params} />,
    },
  ];

  /* Reject user */
  const handleRejectUser = async (id: string) => {};

  /* Approve user */
  const handleActivateUser = async (id: string) => {
    const userId = {
      uuID: id,
    };
    try {
      const response = await activateUser(userId);
      console.log(response);
      handleCloseDialog();
      setSnackbarMessage(response.message);
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
      getUsersList();
    } catch (err: any) {
      console.log(err);
    }
  };

  /* Supend user */
  const handleSuspendUser = async (id: string) => {
    const userId = {
      uuID: id,
    };
    try {
      const response = await suspendUser(userId);
      console.log(response);
      handleCloseDialog();
      setSnackbarMessage(response.message);
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
      getUsersList();
    } catch (err: any) {
      console.log(err);
    }
  };

  // Handler to close the Snackbar
  const handleCloseSnackbar = (event?: any, reason?: any) => {
    // Prevents closing if the user clicks away, if desired
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="favorite-page page-content">
        <h1>Users</h1>
        <div className="users-list">
          <DataGrid
            rows={users}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 5,
                },
              },
            }}
            pageSizeOptions={[5]}
            disableRowSelectionOnClick
          />
          <CustomDialog
            isOpen={openDialog}
            onClose={() => handleCloseDialog()}
            title="User infos"
            className="user"
          >
            <div className="user-listing">
              <div className="user-listing-images">
                <div className="selfie">
                  <img
                    src={user?.row?.personalUserInfo?.userSelfieImage}
                    alt={user?.row?.firstname + "" + user?.row?.firstname}
                  />
                </div>
                <div className="id-scan">
                  <img
                    src={user?.row?.personalUserInfo?.idscanImage}
                    alt="id-scan"
                  />
                </div>
              </div>
              <div className="user-listing-content">
                <ul>
                  <li>First Name</li>
                  <li>{user?.row?.firstname}</li>
                </ul>
                <ul>
                  <li>First Name</li>
                  <li>{user?.row?.lastname}</li>
                </ul>
                <ul>
                  <li>Email</li>
                  <li>{user?.row?.email}</li>
                </ul>
                <ul>
                  <li>Email</li>
                  <li>{user?.row?.email}</li>
                </ul>
                <ul>
                  <li>Country</li>
                  <li>{user?.row?.country}</li>
                </ul>
                <ul>
                  <li>Nationality</li>
                  <li>{user?.row?.personalUserInfo?.nationality}</li>
                </ul>
                <ul>
                  <li>Status</li>
                  <li>
                    <StatusComponent statusText={user?.row?.status} />
                  </li>
                </ul>
                <ul>
                  <li>Date of birth</li>
                  <li>{user?.row?.personalUserInfo?.dateOfBirth}</li>
                </ul>
                <ul>
                  <li>ID Type</li>
                  <li>{user?.row?.personalUserInfo?.idType}</li>
                </ul>
                <ul>
                  <li>ID Number</li>
                  <li>{user?.row?.personalUserInfo?.idNumber}</li>
                </ul>
                <ul>
                  <li>ID Expiry date</li>
                  <li>{user?.row?.personalUserInfo?.idExpiryDate}</li>
                </ul>
                <ul>
                  <li>Residential address</li>
                  <li>{user?.row?.personalUserInfo?.residentialAddress}</li>
                </ul>
                <ul>
                  <li>Digital address</li>
                  <li>{user?.row?.personalUserInfo?.digitalAddress}</li>
                </ul>
                <ul>
                  <li>Digital address</li>
                  <li>{user?.row?.personalUserInfo?.digitalAddress}</li>
                </ul>
                <ul>
                  <li>Employer name</li>
                  <li>{user?.row?.personalUserInfo?.employerName}</li>
                </ul>
                <ul>
                  <li>Employment Job Title</li>
                  <li>{user?.row?.personalUserInfo?.employmentJobTitle}</li>
                </ul>
                <ul>
                  <li>Employment status</li>
                  <li>{user?.row?.personalUserInfo?.employmentStatus}</li>
                </ul>
                <ul>
                  <li>Annual income</li>
                  <li>{user?.row?.financialUserInfo?.annualIncome}</li>
                </ul>
                <ul>
                  <li>Total assets</li>
                  <li>{user?.row?.financialUserInfo?.totalAssets}</li>
                </ul>
                <ul>
                  <li>Bank name</li>
                  <li>{user?.row?.financialUserInfo?.bankName}</li>
                </ul>
                <ul>
                  <li>Bank account number</li>
                  <li>{user?.row?.financialUserInfo?.bankAccountNumber}</li>
                </ul>
                <ul>
                  <li>Next of kin full name</li>
                  <li>{user?.row?.financialUserInfo?.nextOfKinFullName}</li>
                </ul>
                <ul>
                  <li>Next of kin contact number</li>
                  <li>
                    {user?.row?.financialUserInfo?.nextOfKinContactNumber}
                  </li>
                </ul>
                <ul>
                  <li>Created at</li>
                  <li>
                    {user &&
                      format(user?.row?.createdAt, "dd/MM/yyyy HH:mm:ss")}
                  </li>
                </ul>
              </div>
            </div>
            <div className="dialog-actions">
              <button className="cancel" onClick={() => handleCloseDialog()}>
                <span>Cancel</span>
              </button>
              {user?.row?.status === "ACTIVATED" ? (
                <button
                  className="suspend"
                  onClick={() => handleSuspendUser(user?.row?.id)}
                >
                  <span>Suspend</span>
                </button>
              ) : (
                <button
                  className="approve"
                  onClick={() => handleActivateUser(user?.row?.id)}
                >
                  <span>Approve</span>
                </button>
              )}
            </div>
          </CustomDialog>
        </div>
        {/* Snackbar Component */}
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={1000000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity}>
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </div>
    </DashboardLayout>
  );
};

export default UsersPage;
