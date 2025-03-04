import * as React from 'react';
import { alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import FilterListIcon from '@mui/icons-material/FilterList';
import { visuallyHidden } from '@mui/utils';
import { Navigate, useNavigate } from 'react-router-dom';
import Link from '@mui/material/Link';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import apiService from '@/utils/apiService';
import { ApiRequestConfig, ApiResponse } from '@/types/api.types';
import { useCookies } from 'react-cookie';
import EditIcon from '@mui/icons-material/Edit';

interface Data {
  id: number;
  link: string;
  createdAt: string;
  name: string;
}

interface Props{
  saveTrigger:number,
}

function createData(
  id: number,
  name: string,
  link: string,
  createdAt: string,
): Data {
  return {
    id,
    name,
    link,
    createdAt
  };
}

// const rows = [
//   createData(1, 'Cupcake', 'https://www.google.com', '2021-11-10'),
//   createData(2, 'Donut',  'https://www.google.com', '2021-12-10'),
//   createData(3, 'Eclair', 'https://www.google.com', '2021-1-10'),
//   createData(4, 'Frozen yoghurt','https://www.google.com', '2021-10-11'),
//   createData(5, 'Gingerbread', 'https://www.google.com', '2021-10-12'),
//   createData(6, 'Honeycomb','https://www.google.com', '2021-10-8'),
//   createData(7, 'Ice cream sandwich','https://www.google.com', '2022-10-10'),
//   createData(8, 'Jelly Bean','https://www.google.com', '2023-10-10'),
//   createData(9, 'KitKat', 'https://www.google.com', '2021-10-09'),
//   createData(10, 'Lollipop','https://www.google.com', '2021-08-05'),
//   createData(11, 'Marshmallow','https://www.google.com', '2021-10-05'),
//   createData(12, 'Nougat', 'https://www.google.com', '2021-10-10'),
//   createData(13, 'Oreo', 'https://www.google.com', '2021-10-11'),
// ];





function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

type Order = 'asc' | 'desc';

function getComparator<Key extends keyof any>(
  order: Order,
  orderBy: Key,
): (
  a: { [key in Key]: number | string },
  b: { [key in Key]: number | string },
) => number {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

interface HeadCell {
  disablePadding: boolean;
  id: keyof Data;
  label: string;
  numeric: boolean;
}

const headCells: readonly HeadCell[] = [
  {
    id: 'name',
    numeric: false,
    disablePadding: true,
    label: 'Filename',
  },
  {
    id: 'link',
    numeric: true,
    disablePadding: false,
    label: 'Link',
  },
  {
    id: 'createdAt',
    numeric: true,
    disablePadding: false,
    label: 'Created At',
  },

];

interface EnhancedTableProps {
  numSelected: number;
  onRequestSort: (event: React.MouseEvent<unknown>, property: keyof Data) => void;
  onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
  order: Order;
  orderBy: string;
  rowCount: number;
}


function EnhancedTableHead(props: EnhancedTableProps) {
  const { onSelectAllClick, order, orderBy, numSelected, rowCount, onRequestSort } =
    props;
  const createSortHandler =
    (property: keyof Data) => (event: React.MouseEvent<unknown>) => {
      onRequestSort(event, property);
    };

  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
        </TableCell>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'right' : 'left'}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}
interface EnhancedTableToolbarProps {
  numSelected: number;
}
function EnhancedTableToolbar(props: EnhancedTableToolbarProps) {
  const { numSelected } = props;
  return (
    <Toolbar
      sx={[
        {
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
        },
        numSelected > 0 && {
          bgcolor: (theme) =>
            alpha(theme.palette.primary.main, theme.palette.action.activatedOpacity),
        },
      ]}
    >
      {numSelected > 0 ? (
        <Typography
          sx={{ flex: '1 1 100%' }}
          color="inherit"
          variant="subtitle1"
          component="div"
        >
          {numSelected} selected
        </Typography>
      ) : (
        <Typography
          sx={{ flex: '1 1 100%' }}
          variant="h6"
          id="tableTitle"
          component="div"
        >
          MCQs
        </Typography>
      )}
      {numSelected > 0 ? (
        <Tooltip title="Delete">
          <IconButton>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <Tooltip title="Filter list">
          <IconButton>
            <FilterListIcon />
          </IconButton>
        </Tooltip>
      )}
    </Toolbar>
  );
}
export default function EnhancedTable({saveTrigger,}:Props) {
  const [rows, setRows] = React.useState<Data[]>([]);
  const [cookies] = useCookies();
  const token: string = cookies.token;
  React.useEffect(() => {
    const apiRequestConfig: ApiRequestConfig = {
      endpoint: 'api/mcq/getMcqList',
      method: 'GET',
      headers: {
        'X-Authorization': token
      },
    }

    apiService(apiRequestConfig).then((res: ApiResponse) => {
      if (res.status === 200) {
        const updatedRows = res.data.data.map((row: any) =>
          createData(row.id, row.fileName, row.id, row.createdAt)
        );
        setRows(() => [...updatedRows]); // Ensure you're using a new array
        console.log("Res.data:", res.data);
        console.log("Data:", res.data.data);
        console.log("Rows:", updatedRows);
      }
    })
    .catch((err) => {
      console.log("Error:", err);
    }
    );
  }, [saveTrigger]);
  const [order, setOrder] = React.useState<Order>('asc');
  const [orderBy, setOrderBy] = React.useState<keyof Data>('link');
  const [selected, setSelected] = React.useState<readonly number[]>([]);
  const [page, setPage] = React.useState(0);
  const [dense, setDense] = React.useState(false);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: keyof Data,
  ) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {

  };

  const handleClick = (event: React.MouseEvent<unknown>, id: number) => {

  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleChangeDense = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDense(event.target.checked);
  };
  const navigate = useNavigate();

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  const visibleRows = React.useMemo(
    () =>
      [...rows]
        .sort(getComparator(order, orderBy))
        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [rows,order, orderBy, page, rowsPerPage],
  );
  return (
    <Box sx={{ width: '95%', ml:"-5%" }}>
      {rows?.length > 0 &&
        <Paper sx={{ width: '100%', mb: 2 }}>
          <TableContainer>
            <Table
              sx={{
                // minWidth: 750 
              }}
              aria-labelledby="tableTitle"
              size={dense ? 'small' : 'medium'}
            >
              <EnhancedTableHead
                numSelected={selected.length}
                order={order}
                orderBy={orderBy}
                onSelectAllClick={handleSelectAllClick}
                onRequestSort={handleRequestSort}
                rowCount={rows.length}
              />
              <TableBody>
                {visibleRows.map((row, index) => {
                  const labelId = `enhanced-table-checkbox-${index}`;

                  return (
                    <TableRow
                      hover
                      onClick={(event) => handleClick(event, row.id)}
                      tabIndex={-1}
                      key={row.id}
                      sx={{ cursor: 'pointer' }}
                    >
                      <TableCell
                        padding="checkbox"
                      >
                      </TableCell>
                      <TableCell
                        component="th"
                        id={labelId}
                        scope="row"
                        padding="none"
                      >
                        <EditIcon sx={{
                            cursor: 'pointer',
                            marginLeft: '5px',
                            color: 'grey',
                            width: '20px',
                          }} onClick={() => { 
                            navigate(`/mcq/dashboard/${row.link}`);
                            navigator.clipboard.writeText(`${window.location.origin}/mcq/${row.link}`) 
                          }} />
                        {row.name}
                      </TableCell>
                      <TableCell align="right">
                        <Link href={`mcq/${row.link}`}>{row.link}</Link>
                        <Tooltip title="Copy">
                          <ContentCopyIcon sx={{
                            cursor: 'pointer',
                            marginLeft: '5px',
                            color: 'grey',
                            width: '20px',
                          }} onClick={() => { 
                            
                            navigator.clipboard.writeText(`${window.location.origin}/mcq/${row.link}`) 
                          }} />
                        </Tooltip>
                      </TableCell>
                      <TableCell align="right">{row.createdAt}</TableCell>
                    </TableRow>
                  );
                })}
                {emptyRows > 0 && (
                  <TableRow
                    style={{
                      height: (dense ? 33 : 53) * emptyRows,
                    }}
                  >
                    <TableCell colSpan={6} />
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={rows.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      }
    </Box>
  );
}