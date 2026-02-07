import {MatSnackBarConfig} from '@angular/material/snack-bar';

export const snackBarConfigAction: MatSnackBarConfig = {
  horizontalPosition: "start"
}

export const snackBarConfigNoAction: MatSnackBarConfig = {
  duration: 4000,
  horizontalPosition: "start"
}

export const snackBarConfigNoActionLong: MatSnackBarConfig = {
  duration: 8000,
  horizontalPosition: "start"
}
