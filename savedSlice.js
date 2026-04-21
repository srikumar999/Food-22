import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

function NutritionRow({ label, value, unit }) {
  if (value == null) return null;

  return (
    <TableRow hover>
      <TableCell>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
      </TableCell>
      <TableCell align="right">
        <Typography variant="body2" fontWeight={500}>
          {typeof value === 'number' ? value.toFixed(1) : value}
          {unit ? ` ${unit}` : ''}
        </Typography>
      </TableCell>
    </TableRow>
  );
}

export default NutritionRow;
