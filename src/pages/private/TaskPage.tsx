import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Container,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import DeleteIcon from '@mui/icons-material/Delete';
import { useAlert, useAxios } from '../../hooks';

type Task = {
  id: number;
  name: string;
  done: boolean;
};

export const TaskPage = () => {
  const { showAlert } = useAlert();
  const axios = useAxios();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState('');

  const getErrorMessage = (error: unknown) => {
    if (error instanceof Error) return error.message;
    return String(error);
  };

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get('/tasks?limit=100');
      const payload = response.data;
      const data: Task[] = Array.isArray(payload)
        ? payload
        : payload?.data || [];
      setTasks(data);
    } catch (error: unknown) {
      showAlert(getErrorMessage(error), 'error');
    } finally {
      setLoading(false);
    }
  }, [axios, showAlert]);

  useEffect(() => {
    const initialLoad = async () => {
      await fetchTasks();
    };
    void initialLoad();
  }, [fetchTasks]);

  const handleCreateTask = async () => {
    if (!newTaskName.trim()) {
      showAlert('La tarea debe tener un nombre', 'warning');
      return;
    }

    setSaving(true);
    try {
      await axios.post('/tasks', { name: newTaskName.trim() });
      setNewTaskName('');
      showAlert('Tarea creada correctamente', 'success');
      await fetchTasks();
    } catch (error: unknown) {
      showAlert(getErrorMessage(error), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleDone = async (task: Task) => {
    setSaving(true);
    try {
      await axios.patch(`/tasks/${task.id}`, { done: !task.done });
      showAlert(
        task.done ? 'Tarea marcada como pendiente' : 'Tarea completada',
        'success',
      );
      setTasks((prev) =>
        prev.map((item) =>
          item.id === task.id ? { ...item, done: !item.done } : item,
        ),
      );
    } catch (error: unknown) {
      showAlert(getErrorMessage(error), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (task: Task) => {
    setEditingId(task.id);
    setEditingName(task.name);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingName('');
  };

  const handleSaveEdit = async () => {
    if (editingId === null) return;
    if (!editingName.trim()) {
      showAlert('El nombre de la tarea no puede estar vacío', 'warning');
      return;
    }

    setSaving(true);
    try {
      await axios.put(`/tasks/${editingId}`, { name: editingName.trim() });
      setTasks((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, name: editingName.trim() } : item,
        ),
      );
      showAlert('Tarea actualizada', 'success');
      handleCancelEdit();
    } catch (error: unknown) {
      showAlert(getErrorMessage(error), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (taskId: number) => {
    setSaving(true);
    try {
      await axios.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
      showAlert('Tarea eliminada correctamente', 'success');
    } catch (error: unknown) {
      showAlert(getErrorMessage(error), 'error');
    } finally {
      setSaving(false);
    }
  };

  const totalTasks = tasks.length;
  const completedTasks = useMemo(
    () => tasks.filter((task) => task.done).length,
    [tasks],
  );
  const pendingTasks = useMemo(
    () => tasks.filter((task) => !task.done).length,
    [tasks],
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Mis tareas
      </Typography>

      <Paper sx={{ p: 3, mb: 4 }} elevation={3}>
        <Typography variant="h6" gutterBottom>
          Agregar tarea
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            label="Nueva tarea"
            value={newTaskName}
            onChange={(event) => setNewTaskName(event.target.value)}
            fullWidth
            disabled={saving}
          />
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreateTask}
            disabled={saving}
          >
            Crear
          </Button>
        </Box>
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }} elevation={3}>
        <Typography variant="subtitle1" gutterBottom>
          Total: {totalTasks} · Pendientes: {pendingTasks} · Completadas: {completedTasks}
        </Typography>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Hecha</TableCell>
                  <TableCell>Nombre</TableCell>
                  <TableCell>Estado</TableCell>
                  <TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tasks.map((task) => (
                  <TableRow
                    key={task.id}
                    hover
                    sx={{
                      backgroundColor: task.done ? 'rgba(76, 175, 80, 0.08)' : 'rgba(255, 179, 0, 0.08)',
                    }}
                  >
                    <TableCell>
                      <Checkbox
                        checked={task.done}
                        onChange={() => handleToggleDone(task)}
                        disabled={saving}
                      />
                    </TableCell>
                    <TableCell>
                      {editingId === task.id ? (
                        <TextField
                          value={editingName}
                          onChange={(event) => setEditingName(event.target.value)}
                          fullWidth
                          size="small"
                          disabled={saving}
                        />
                      ) : (
                        <Typography
                          sx={{
                            textDecoration: task.done ? 'line-through' : 'none',
                            color: task.done ? 'text.secondary' : 'text.primary',
                          }}
                        >
                          {task.name}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant={task.done ? 'contained' : 'outlined'}
                        color={task.done ? 'success' : 'warning'}
                        size="small"
                        onClick={() => handleToggleDone(task)}
                        disabled={saving}
                      >
                        {task.done ? 'Finalizada' : 'Pendiente'}
                      </Button>
                    </TableCell>
                    <TableCell align="right">
                      {editingId === task.id ? (
                        <>
                          <Tooltip title="Guardar cambios">
                            <IconButton
                              color="primary"
                              onClick={handleSaveEdit}
                              disabled={saving}
                            >
                              <SaveIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Cancelar">
                            <IconButton
                              color="inherit"
                              onClick={handleCancelEdit}
                              disabled={saving}
                            >
                              <CancelIcon />
                            </IconButton>
                          </Tooltip>
                        </>
                      ) : (
                        <>
                          <Tooltip title="Editar tarea">
                            <IconButton
                              color="primary"
                              onClick={() => handleEdit(task)}
                              disabled={saving}
                            >
                              <EditIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Eliminar tarea">
                            <IconButton
                              color="error"
                              onClick={() => handleDelete(task.id)}
                              disabled={saving}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Tooltip>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {tasks.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      No hay tareas registradas.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Container>
  );
};
