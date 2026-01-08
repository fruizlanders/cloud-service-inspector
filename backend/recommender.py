def generate_recommendations(analysis):
    recs = []
    if analysis["stuck_orders"]:
        recs.append("Revisar orquestador: hay órdenes atascadas en estado PENDING.")
    if any("DB_CONN_TIMEOUT" in f.get("error", "") for f in analysis["failed_orders"]):
        recs.append("Verificar conectividad y pool de conexiones a la base de datos.")
    if analysis["health_score"] < 80:
        recs.append("Considerar reinicio controlado del servicio order-processor.")
    if not recs:
        recs.append("Sistema operativo dentro de parámetros normales.")
    return recs
