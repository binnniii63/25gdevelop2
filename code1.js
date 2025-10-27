gdjs.scene_322Code = {};
gdjs.scene_322Code.localVariables = [];
gdjs.scene_322Code.idToCallbackMap = new Map();
gdjs.scene_322Code.GDbgObjects1= [];
gdjs.scene_322Code.GDbgObjects2= [];
gdjs.scene_322Code.GDbgObjects3= [];
gdjs.scene_322Code.GDdoor_9595closedObjects1= [];
gdjs.scene_322Code.GDdoor_9595closedObjects2= [];
gdjs.scene_322Code.GDdoor_9595closedObjects3= [];
gdjs.scene_322Code.GDdoor_9595openedObjects1= [];
gdjs.scene_322Code.GDdoor_9595openedObjects2= [];
gdjs.scene_322Code.GDdoor_9595openedObjects3= [];
gdjs.scene_322Code.GDplateObjects1= [];
gdjs.scene_322Code.GDplateObjects2= [];
gdjs.scene_322Code.GDplateObjects3= [];
gdjs.scene_322Code.GDbreadObjects1= [];
gdjs.scene_322Code.GDbreadObjects2= [];
gdjs.scene_322Code.GDbreadObjects3= [];
gdjs.scene_322Code.GDNewTiledSpriteObjects1= [];
gdjs.scene_322Code.GDNewTiledSpriteObjects2= [];
gdjs.scene_322Code.GDNewTiledSpriteObjects3= [];
gdjs.scene_322Code.GDyumObjects1= [];
gdjs.scene_322Code.GDyumObjects2= [];
gdjs.scene_322Code.GDyumObjects3= [];
gdjs.scene_322Code.GDmouthObjects1= [];
gdjs.scene_322Code.GDmouthObjects2= [];
gdjs.scene_322Code.GDmouthObjects3= [];


gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDNewTiledSpriteObjects1Objects = Hashtable.newFrom({"NewTiledSprite": gdjs.scene_322Code.GDNewTiledSpriteObjects1});
gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDmouthObjects1Objects = Hashtable.newFrom({"mouth": gdjs.scene_322Code.GDmouthObjects1});
gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDNewTiledSpriteObjects1Objects = Hashtable.newFrom({"NewTiledSprite": gdjs.scene_322Code.GDNewTiledSpriteObjects1});
gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDmouthObjects1Objects = Hashtable.newFrom({"mouth": gdjs.scene_322Code.GDmouthObjects1});
gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDplateObjects1Objects = Hashtable.newFrom({"plate": gdjs.scene_322Code.GDplateObjects1});
gdjs.scene_322Code.asyncCallback9682460 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.scene_322Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("mouth"), gdjs.scene_322Code.GDmouthObjects3);

gdjs.copyArray(asyncObjectsList.getObjects("yum"), gdjs.scene_322Code.GDyumObjects3);

{for(var i = 0, len = gdjs.scene_322Code.GDyumObjects3.length ;i < len;++i) {
    gdjs.scene_322Code.GDyumObjects3[i].hide();
}
}
{for(var i = 0, len = gdjs.scene_322Code.GDmouthObjects3.length ;i < len;++i) {
    gdjs.scene_322Code.GDmouthObjects3[i].getBehavior("Animation").setAnimationIndex(0);
}
}
gdjs.scene_322Code.localVariables.length = 0;
}
gdjs.scene_322Code.idToCallbackMap.set(9682460, gdjs.scene_322Code.asyncCallback9682460);
gdjs.scene_322Code.eventsList0 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.scene_322Code.localVariables);
/* Don't save mouth as it will be provided by the parent asyncObjectsList. */
for (const obj of gdjs.scene_322Code.GDyumObjects2) asyncObjectsList.addObject("yum", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.scene_322Code.asyncCallback9682460(runtimeScene, asyncObjectsList)), 9682460, asyncObjectsList);
}
}

}


};gdjs.scene_322Code.asyncCallback9681332 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.scene_322Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("bread"), gdjs.scene_322Code.GDbreadObjects2);

gdjs.copyArray(runtimeScene.getObjects("yum"), gdjs.scene_322Code.GDyumObjects2);
{for(var i = 0, len = gdjs.scene_322Code.GDbreadObjects2.length ;i < len;++i) {
    gdjs.scene_322Code.GDbreadObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.scene_322Code.GDyumObjects2.length ;i < len;++i) {
    gdjs.scene_322Code.GDyumObjects2[i].hide(false);
}
}

{ //Subevents
gdjs.scene_322Code.eventsList0(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.scene_322Code.localVariables.length = 0;
}
gdjs.scene_322Code.idToCallbackMap.set(9681332, gdjs.scene_322Code.asyncCallback9681332);
gdjs.scene_322Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.scene_322Code.localVariables);
for (const obj of gdjs.scene_322Code.GDbreadObjects1) asyncObjectsList.addObject("bread", obj);
for (const obj of gdjs.scene_322Code.GDmouthObjects1) asyncObjectsList.addObject("mouth", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.scene_322Code.asyncCallback9681332(runtimeScene, asyncObjectsList)), 9681332, asyncObjectsList);
}
}

}


};gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDmouthObjects1Objects = Hashtable.newFrom({"mouth": gdjs.scene_322Code.GDmouthObjects1});
gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDdoor_95959595openedObjects1Objects = Hashtable.newFrom({"door_opened": gdjs.scene_322Code.GDdoor_9595openedObjects1});
gdjs.scene_322Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("mouth"), gdjs.scene_322Code.GDmouthObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.scene_322Code.GDmouthObjects1.length !== 0 ? gdjs.scene_322Code.GDmouthObjects1[0] : null), true, "", 0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite"), gdjs.scene_322Code.GDNewTiledSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("mouth"), gdjs.scene_322Code.GDmouthObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDNewTiledSpriteObjects1Objects, gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDmouthObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.scene_322Code.GDNewTiledSpriteObjects1 */
/* Reuse gdjs.scene_322Code.GDmouthObjects1 */
{for(var i = 0, len = gdjs.scene_322Code.GDmouthObjects1.length ;i < len;++i) {
    gdjs.scene_322Code.GDmouthObjects1[i].separateFromObjectsList(gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDNewTiledSpriteObjects1Objects, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bread"), gdjs.scene_322Code.GDbreadObjects1);
gdjs.copyArray(runtimeScene.getObjects("yum"), gdjs.scene_322Code.GDyumObjects1);
{for(var i = 0, len = gdjs.scene_322Code.GDbreadObjects1.length ;i < len;++i) {
    gdjs.scene_322Code.GDbreadObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.scene_322Code.GDyumObjects1.length ;i < len;++i) {
    gdjs.scene_322Code.GDyumObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mouth"), gdjs.scene_322Code.GDmouthObjects1);
gdjs.copyArray(runtimeScene.getObjects("plate"), gdjs.scene_322Code.GDplateObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDmouthObjects1Objects, gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDplateObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9680972);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bread"), gdjs.scene_322Code.GDbreadObjects1);
/* Reuse gdjs.scene_322Code.GDmouthObjects1 */
{gdjs.evtTools.sound.playSound(runtimeScene, "S-eating.mp3", false, 100, 1);
}
{for(var i = 0, len = gdjs.scene_322Code.GDmouthObjects1.length ;i < len;++i) {
    gdjs.scene_322Code.GDmouthObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.scene_322Code.GDbreadObjects1.length ;i < len;++i) {
    gdjs.scene_322Code.GDbreadObjects1[i].hide(false);
}
}

{ //Subevents
gdjs.scene_322Code.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "S-jazz.mp3", 0, true, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("door_opened"), gdjs.scene_322Code.GDdoor_9595openedObjects1);
gdjs.copyArray(runtimeScene.getObjects("mouth"), gdjs.scene_322Code.GDmouthObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDmouthObjects1Objects, gdjs.scene_322Code.mapOfGDgdjs_9546scene_9595322Code_9546GDdoor_95959595openedObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "scene 3", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.scene_322Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.scene_322Code.GDbgObjects1.length = 0;
gdjs.scene_322Code.GDbgObjects2.length = 0;
gdjs.scene_322Code.GDbgObjects3.length = 0;
gdjs.scene_322Code.GDdoor_9595closedObjects1.length = 0;
gdjs.scene_322Code.GDdoor_9595closedObjects2.length = 0;
gdjs.scene_322Code.GDdoor_9595closedObjects3.length = 0;
gdjs.scene_322Code.GDdoor_9595openedObjects1.length = 0;
gdjs.scene_322Code.GDdoor_9595openedObjects2.length = 0;
gdjs.scene_322Code.GDdoor_9595openedObjects3.length = 0;
gdjs.scene_322Code.GDplateObjects1.length = 0;
gdjs.scene_322Code.GDplateObjects2.length = 0;
gdjs.scene_322Code.GDplateObjects3.length = 0;
gdjs.scene_322Code.GDbreadObjects1.length = 0;
gdjs.scene_322Code.GDbreadObjects2.length = 0;
gdjs.scene_322Code.GDbreadObjects3.length = 0;
gdjs.scene_322Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.scene_322Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.scene_322Code.GDNewTiledSpriteObjects3.length = 0;
gdjs.scene_322Code.GDyumObjects1.length = 0;
gdjs.scene_322Code.GDyumObjects2.length = 0;
gdjs.scene_322Code.GDyumObjects3.length = 0;
gdjs.scene_322Code.GDmouthObjects1.length = 0;
gdjs.scene_322Code.GDmouthObjects2.length = 0;
gdjs.scene_322Code.GDmouthObjects3.length = 0;

gdjs.scene_322Code.eventsList2(runtimeScene);
gdjs.scene_322Code.GDbgObjects1.length = 0;
gdjs.scene_322Code.GDbgObjects2.length = 0;
gdjs.scene_322Code.GDbgObjects3.length = 0;
gdjs.scene_322Code.GDdoor_9595closedObjects1.length = 0;
gdjs.scene_322Code.GDdoor_9595closedObjects2.length = 0;
gdjs.scene_322Code.GDdoor_9595closedObjects3.length = 0;
gdjs.scene_322Code.GDdoor_9595openedObjects1.length = 0;
gdjs.scene_322Code.GDdoor_9595openedObjects2.length = 0;
gdjs.scene_322Code.GDdoor_9595openedObjects3.length = 0;
gdjs.scene_322Code.GDplateObjects1.length = 0;
gdjs.scene_322Code.GDplateObjects2.length = 0;
gdjs.scene_322Code.GDplateObjects3.length = 0;
gdjs.scene_322Code.GDbreadObjects1.length = 0;
gdjs.scene_322Code.GDbreadObjects2.length = 0;
gdjs.scene_322Code.GDbreadObjects3.length = 0;
gdjs.scene_322Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.scene_322Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.scene_322Code.GDNewTiledSpriteObjects3.length = 0;
gdjs.scene_322Code.GDyumObjects1.length = 0;
gdjs.scene_322Code.GDyumObjects2.length = 0;
gdjs.scene_322Code.GDyumObjects3.length = 0;
gdjs.scene_322Code.GDmouthObjects1.length = 0;
gdjs.scene_322Code.GDmouthObjects2.length = 0;
gdjs.scene_322Code.GDmouthObjects3.length = 0;


return;

}

gdjs['scene_322Code'] = gdjs.scene_322Code;
